package did

import (
	"net"
	"net/http"
	"net/http/httptest"
	"net/netip"
	"net/url"
	"runtime"
	"slices"
	"strings"
	"sync/atomic"
	"syscall"
	"testing"

	"github.com/stretchr/testify/require"
)

func noProxy(*http.Request) (*url.URL, error) { return nil, nil }

// newCountingServer returns a local server, and the number of connections it received.
func newCountingServer(t *testing.T, handler http.HandlerFunc) (*httptest.Server, *atomic.Int32) {
	t.Helper()
	if runtime.GOARCH == "wasm" || runtime.GOOS == "plan9" {
		t.Skip("net.Dialer.Control is unavailable on this platform")
	}
	var conns atomic.Int32
	srv := httptest.NewUnstartedServer(handler)
	srv.Config.ConnState = func(_ net.Conn, state http.ConnState) {
		if state == http.StateNew {
			conns.Add(1)
		}
	}
	srv.Start()
	t.Cleanup(srv.Close)
	return srv, &conns
}

func ok(w http.ResponseWriter, _ *http.Request) { w.WriteHeader(http.StatusOK) }

func TestIsPublicAddr(t *testing.T) {
	for _, addr := range []string{
		"1.1.1.1", "8.8.8.8", "100.63.255.255", "100.128.0.0", "172.15.0.1", "172.32.0.1", "223.255.255.255",
		"2606:4700:4700::1111", "2001:4860:4860::8888", "2a00:1450:4007::1",
		"::ffff:8.8.8.8",   // IPv4-mapped
		"64:ff9b::8.8.8.8", // NAT64
	} {
		require.True(t, isPublicAddr(netip.MustParseAddr(addr)), addr)
	}

	for _, addr := range []string{
		"0.0.0.0", "10.0.0.1", "100.64.0.1", "100.100.100.200", "127.0.0.1", "127.1.2.3", "168.63.129.16",
		"169.254.169.254", "172.16.0.1", "172.31.255.255", "192.0.0.192", "192.0.2.1", "192.88.99.1",
		"192.168.1.1", "198.18.0.1", "198.19.255.255", "198.51.100.1", "203.0.113.1", "224.0.0.1",
		"240.0.0.1", "255.255.255.255",
		"::", "::1", "fe80::1", "fe80::1%eth0", "fc00::1", "fd00:ec2::254", "fec0::1", "ff02::1",
		"100::1", "2001:db8::1", "3fff::1", "5f00::1",
		// IPv4 embedded in IPv6
		"::127.0.0.1",
		"::ffff:127.0.0.1", "::ffff:169.254.169.254", "::ffff:10.0.0.1%eth0",
		"64:ff9b::127.0.0.1", "64:ff9b::169.254.169.254", "64:ff9b:1::10.0.0.1",
		"2002:7f00:1::", "2002:a9fe:a9fe::",
		"2001:0:4136:e378:8000:63bf:80ff:fffe",
	} {
		require.False(t, isPublicAddr(netip.MustParseAddr(addr)), addr)
	}

	require.False(t, isPublicAddr(netip.Addr{}))
}

func TestDefaultResolutionClient(t *testing.T) {
	opts := CollectResolutionOpts(nil)
	require.Same(t, defaultResolutionClient, opts.HttpClient())
	require.Equal(t, defaultResolutionTimeout, defaultResolutionClient.Timeout)

	custom := &http.Client{}
	opts = CollectResolutionOpts([]ResolutionOption{WithHttpClient(custom)})
	require.Same(t, custom, opts.HttpClient())
}

func TestResolutionClientRedirectPolicy(t *testing.T) {
	secure := httptest.NewRequest(http.MethodGet, "https://example.com/did.json", nil)
	insecure := httptest.NewRequest(http.MethodGet, "http://example.org/did.json", nil)
	via := []*http.Request{secure}
	check := defaultResolutionClient.CheckRedirect

	require.NoError(t, check(secure, via))
	require.ErrorContains(t, check(insecure, via), "refusing to redirect from HTTPS")
	require.ErrorContains(t, check(secure, slices.Repeat(via, 10)), "stopped after 10 redirects")
}

func TestResolutionClientRefusesNonPublicAddress(t *testing.T) {
	srv, conns := newCountingServer(t, ok)
	_, port, err := net.SplitHostPort(srv.Listener.Addr().String())
	require.NoError(t, err)

	client := newResolutionClient(noProxy, refuseNonPublicAddress)

	for _, host := range []string{
		"127.0.0.1",
		"localhost", // goes through name resolution
		"[::ffff:127.0.0.1]",
		"0.0.0.0",
	} {
		t.Run(host, func(t *testing.T) {
			_, err := client.Get("http://" + host + ":" + port)
			require.ErrorContains(t, err, "refusing to connect to non-public address")
		})
	}
	require.Zero(t, conns.Load())
}

func TestResolutionClientRedirects(t *testing.T) {
	target, targetConns := newCountingServer(t, ok)
	origin, originConns := newCountingServer(t, func(w http.ResponseWriter, r *http.Request) {
		http.Redirect(w, r, target.URL, http.StatusFound)
	})

	// everything is on the loopback, so pretend that some servers have a public address
	allowing := func(servers ...*httptest.Server) dialControlFunc {
		return func(network, address string, c syscall.RawConn) error {
			for _, srv := range servers {
				if address == srv.Listener.Addr().String() {
					return nil
				}
			}
			return refuseNonPublicAddress(network, address, c)
		}
	}

	t.Run("to a non-public address", func(t *testing.T) {
		_, err := newResolutionClient(noProxy, allowing(origin)).Get(origin.URL)
		require.ErrorContains(t, err, "refusing to connect to non-public address")
		require.EqualValues(t, 1, originConns.Load())
		require.Zero(t, targetConns.Load())
	})

	t.Run("to a public address", func(t *testing.T) {
		res, err := newResolutionClient(noProxy, allowing(origin, target)).Get(origin.URL)
		require.NoError(t, err)
		defer res.Body.Close()
		require.Equal(t, http.StatusOK, res.StatusCode)
		require.EqualValues(t, 1, targetConns.Load())
	})
}

func TestResolutionClientProxy(t *testing.T) {
	target, targetConns := newCountingServer(t, ok)
	proxy, proxyConns := newCountingServer(t, func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Host == "redirect.example.com" {
			http.Redirect(w, r, target.URL, http.StatusFound)
			return
		}
		w.WriteHeader(http.StatusOK)
	})
	proxyURL, err := url.Parse(proxy.URL)
	require.NoError(t, err)

	// similar to NO_PROXY: only example.com goes through the proxy
	client := newResolutionClient(func(req *http.Request) (*url.URL, error) {
		if strings.HasSuffix(req.URL.Hostname(), "example.com") {
			return proxyURL, nil
		}
		return nil, nil
	}, refuseNonPublicAddress)

	t.Run("a proxy can have a non-public address", func(t *testing.T) {
		res, err := client.Get("http://example.com")
		require.NoError(t, err)
		defer res.Body.Close()
		require.Equal(t, http.StatusOK, res.StatusCode)
		require.EqualValues(t, 1, proxyConns.Load())
	})

	t.Run("direct connections are still checked", func(t *testing.T) {
		_, err := client.Get(target.URL)
		require.ErrorContains(t, err, "refusing to connect to non-public address")
	})

	t.Run("redirect from proxied to direct is still checked", func(t *testing.T) {
		_, err := client.Get("http://redirect.example.com")
		require.ErrorContains(t, err, "refusing to connect to non-public address")
	})

	require.Zero(t, targetConns.Load())
}
