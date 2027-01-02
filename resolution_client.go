package did

import (
	"errors"
	"fmt"
	"net"
	"net/http"
	"net/netip"
	"net/url"
	"runtime"
	"syscall"
	"time"
)

// defaultResolutionTimeout bounds a whole resolution request: connection, redirects and reading the body.
const defaultResolutionTimeout = 10 * time.Second

// defaultResolutionClient is used for resolution unless the caller gives its own with WithHttpClient.
//
// A DID to resolve is often untrusted and can name any host. See WithHttpClient for the
// address and redirect restrictions, including the exceptions for proxies, wasm and Plan 9.
var defaultResolutionClient = newResolutionClient(http.ProxyFromEnvironment, refuseNonPublicAddress)

type proxyFunc func(*http.Request) (*url.URL, error)
type dialControlFunc func(network, address string, c syscall.RawConn) error

func newResolutionClient(proxy proxyFunc, control dialControlFunc) *http.Client {
	return &http.Client{
		Timeout: defaultResolutionTimeout,
		CheckRedirect: func(req *http.Request, via []*http.Request) error {
			// Keep the entire resolution over TLS, including redirects to public addresses.
			// See https://w3c-ccg.github.io/did-method-web/#in-transit-security.
			if via[len(via)-1].URL.Scheme == "https" && req.URL.Scheme != "https" {
				return errors.New("refusing to redirect from HTTPS to an insecure URL")
			}
			// Keep the net/http default limit.
			if len(via) >= 10 {
				return errors.New("stopped after 10 redirects")
			}
			return nil
		},
		Transport: &guardedTransport{
			proxy:   proxy,
			direct:  newHttpTransport(nil, control),
			proxied: newHttpTransport(proxy, nil),
		},
	}
}

// guardedTransport applies the dial control to direct connections only. Through a proxy, we only
// connect to the proxy: its address is chosen by the operator and is commonly private, and restricting
// the final destination is up to the proxy.
type guardedTransport struct {
	proxy   proxyFunc
	direct  *http.Transport
	proxied *http.Transport
}

// RoundTrip checks each redirect hop that net/http follows.
func (t *guardedTransport) RoundTrip(req *http.Request) (*http.Response, error) {
	if runtime.GOOS == "js" {
		// Fetch follows redirects internally, before CheckRedirect can inspect the next URL.
		// See https://go.dev/src/net/http/roundtrip_js.go.
		req = req.Clone(req.Context())
		req.Header.Set("js.fetch:redirect", "error")
	}
	// on error, let the proxied transport report it
	if u, err := t.proxy(req); err != nil || u != nil {
		return t.proxied.RoundTrip(req)
	}
	return t.direct.RoundTrip(req)
}

// newHttpTransport returns a transport with the same settings as http.DefaultTransport.
func newHttpTransport(proxy proxyFunc, control dialControlFunc) *http.Transport {
	res := &http.Transport{
		Proxy:                 proxy,
		ForceAttemptHTTP2:     true,
		MaxIdleConns:          100,
		IdleConnTimeout:       90 * time.Second,
		TLSHandshakeTimeout:   10 * time.Second,
		ExpectContinueTimeout: 1 * time.Second,
	}
	// On wasm, the host makes the connections, and setting a dialer would disable the Fetch API.
	// Plan 9 ignores Dialer.Control, so neither platform enforces the address check.
	if runtime.GOARCH != "wasm" {
		res.DialContext = (&net.Dialer{
			Timeout:   30 * time.Second,
			KeepAlive: 30 * time.Second,
			Control:   control,
		}).DialContext
	}
	return res
}

// refuseNonPublicAddress is a net.Dialer.Control function. It runs after the DNS resolution, on the
// exact address about to be connected to, so a DNS answer can't change between the check and the use.
func refuseNonPublicAddress(_, address string, _ syscall.RawConn) error {
	addrPort, err := netip.ParseAddrPort(address)
	if err != nil {
		return fmt.Errorf("refusing to connect: %w", err)
	}
	if !isPublicAddr(addrPort.Addr()) {
		return fmt.Errorf("refusing to connect to non-public address %s", addrPort.Addr())
	}
	return nil
}

var (
	// publicIPv6 is the only range allocated for global unicast.
	publicIPv6 = netip.MustParsePrefix("2000::/3")

	// nat64 embeds an IPv4 address in its last 4 bytes. IPv6-only networks use it to reach IPv4 hosts.
	nat64 = netip.MustParsePrefix("64:ff9b::/96")

	// nonPublicPrefixes are the ranges that no public host uses, and that the netip.Addr methods
	// used in isPublicAddr don't cover. For IPv6, only the exceptions within publicIPv6 are listed.
	//
	// See https://www.iana.org/assignments/iana-ipv4-special-registry
	// and https://www.iana.org/assignments/iana-ipv6-special-registry
	nonPublicPrefixes = []netip.Prefix{
		netip.MustParsePrefix("0.0.0.0/8"),        // "this network"
		netip.MustParsePrefix("100.64.0.0/10"),    // carrier-grade NAT
		netip.MustParsePrefix("168.63.129.16/32"), // Azure host services, only reachable from within a VM
		netip.MustParsePrefix("192.0.0.0/24"),     // IETF protocol assignments
		netip.MustParsePrefix("192.0.2.0/24"),     // documentation
		netip.MustParsePrefix("192.88.99.0/24"),   // 6to4 relay (deprecated)
		netip.MustParsePrefix("198.18.0.0/15"),    // benchmarking
		netip.MustParsePrefix("198.51.100.0/24"),  // documentation
		netip.MustParsePrefix("203.0.113.0/24"),   // documentation
		netip.MustParsePrefix("240.0.0.0/4"),      // reserved

		netip.MustParsePrefix("2001::/23"),     // IETF protocol assignments, including Teredo
		netip.MustParsePrefix("2001:db8::/32"), // documentation
		netip.MustParsePrefix("2002::/16"),     // 6to4 (deprecated), embeds an IPv4 address
		netip.MustParsePrefix("3fff::/20"),     // documentation
	}
)

// isPublicAddr reports whether addr can belong to a host on the public internet.
func isPublicAddr(addr netip.Addr) bool {
	// IPv4-mapped IPv6 addresses connect to the IPv4 address
	addr = addr.Unmap()

	if nat64.Contains(addr) {
		b := addr.As16()
		addr = netip.AddrFrom4([4]byte(b[12:]))
	}
	// IsGlobalUnicast excludes loopback, link-local, multicast, unspecified and broadcast addresses
	if !addr.IsGlobalUnicast() || addr.IsPrivate() {
		return false
	}
	if addr.Is6() && !publicIPv6.Contains(addr) {
		return false
	}
	for _, prefix := range nonPublicPrefixes {
		if prefix.Contains(addr) {
			return false
		}
	}
	return true
}
