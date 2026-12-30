package did

import (
	"context"
	"net/http"

	"github.com/ucan-wg/go-did-it/crypto"
)

type ResolutionOpts struct {
	ctx                    context.Context
	keyPolicy              *crypto.KeyPolicy
	hintVerificationMethod []string
	client                 HttpClient
}

func (opts *ResolutionOpts) Context() context.Context {
	if opts.ctx != nil {
		return opts.ctx
	}
	return context.Background()
}

func (opts *ResolutionOpts) KeyPolicy() *crypto.KeyPolicy {
	if opts.keyPolicy == nil {
		return crypto.DefaultKeyPolicy
	}
	return opts.keyPolicy
}

func (opts *ResolutionOpts) HasVerificationMethodHint(hint string) bool {
	for _, h := range opts.hintVerificationMethod {
		if h == hint {
			return true
		}
	}
	return false
}

// HttpClient returns the client given with WithHttpClient, or the default client described there.
func (opts *ResolutionOpts) HttpClient() HttpClient {
	if opts.client != nil {
		return opts.client
	}
	return defaultResolutionClient
}

func CollectResolutionOpts(opts []ResolutionOption) ResolutionOpts {
	res := ResolutionOpts{}
	for _, opt := range opts {
		opt(&res)
	}
	return res
}

type ResolutionOption func(opts *ResolutionOpts)

// WithResolutionContext provides a go context to use for the resolution.
// This context can be used for deadline or cancellation.
func WithResolutionContext(ctx context.Context) ResolutionOption {
	return func(opts *ResolutionOpts) {
		opts.ctx = ctx
	}
}

// WithKeyPolicy provides a KeyPolicy, the set of cryptographic key algorithms
// allowed during resolution. If the DID to resolve has an algorithm not accepted
// by this policy, resolution will fail.
// This is a way for the caller to control what algorithms are deemed safe or expected.
func WithKeyPolicy(policy *crypto.KeyPolicy) ResolutionOption {
	return func(opts *ResolutionOpts) {
		opts.keyPolicy = policy
	}
}

// WithResolutionHintVerificationMethod adds a hint for the type of verification method to be used
// when resolving and constructing the DID Document, if possible.
// Hints are expected to be VerificationMethod string types, like ed25519vm.Type.
func WithResolutionHintVerificationMethod(hint string) ResolutionOption {
	return func(opts *ResolutionOpts) {
		if len(hint) == 0 {
			return
		}
		for _, s := range opts.hintVerificationMethod {
			if s == hint {
				return
			}
		}
		opts.hintVerificationMethod = append(opts.hintVerificationMethod, hint)
	}
}

type HttpClient interface {
	Do(req *http.Request) (*http.Response, error)
}

// WithHttpClient provides an HttpClient to be used during resolution, instead of the default one.
//
// The default client has a 10s timeout and uses the proxy configured in the environment, if any.
// It follows HTTPS redirects but refuses a downgrade to HTTP. On js/wasm it disables redirects
// because the Fetch API handles them internally.
//
// As a DID can name any host, the client refuses direct connections to non-public addresses
// (loopback, private networks, cloud metadata services...), including after a redirect.
// This address check is unavailable on wasm and Plan 9. For proxied requests, the proxy
// must enforce its own address restrictions.
//
// The given client replaces all of that, including the address restriction. It is then up to the
// caller to provide equivalent protections when resolving untrusted DIDs.
func WithHttpClient(client HttpClient) ResolutionOption {
	return func(opts *ResolutionOpts) {
		opts.client = client
	}
}
