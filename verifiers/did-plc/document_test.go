package didplc

import (
	"encoding/json/v2"
	"io"
	"net/http"
	"strings"
	"testing"

	"github.com/stretchr/testify/require"

	"github.com/ucan-wg/go-did-it"
	"github.com/ucan-wg/go-did-it/crypto"
	"github.com/ucan-wg/go-did-it/crypto/ed25519"
	"github.com/ucan-wg/go-did-it/crypto/p256"
	"github.com/ucan-wg/go-did-it/crypto/secp256k1"
)

func TestWithKeyPolicy(t *testing.T) {
	// current resolved /data for did:plc:ewvi7nxzyoun6zhxrhs64oiz,
	// whose "atproto" verification method holds a secp256k1 key.
	resolvedData := `{"did":"did:plc:ewvi7nxzyoun6zhxrhs64oiz","verificationMethods":{"atproto":"did:key:zQ3shunBKsXixLxKtC5qeSG9E4J5RkGN57im31pcTzbNQnm5w"},"rotationKeys":["did:key:zQ3shhCGUqDKjStzuDxPkTxN6ujddP4RkEKJJouJGRRkaLGbg","did:key:zQ3shpKnbdPx3g3CmPf5cRVTPe1HtSwVn5ish3wSnDPQCbLJK"],"alsoKnownAs":["at://atproto.com"],"services":{"atproto_pds":{"type":"AtprotoPersonalDataServer","endpoint":"https://enoki.us-east.host.bsky.network"}}}`

	d, err := did.Parse("did:plc:ewvi7nxzyoun6zhxrhs64oiz")
	require.NoError(t, err)

	// A KeyPolicy allowing secp256k1: resolution succeeds.
	doc, err := d.Document(
		did.WithHttpClient(&MockHTTPClient{resp: resolvedData}),
		did.WithKeyPolicy(crypto.NewKeyPolicy(secp256k1.KeyType())),
	)
	require.NoError(t, err)
	require.NotNil(t, doc)

	// A KeyPolicy allowing only Ed25519: the secp256k1 key is not in the set, so resolution fails.
	_, err = d.Document(
		did.WithHttpClient(&MockHTTPClient{resp: resolvedData}),
		did.WithKeyPolicy(crypto.NewKeyPolicy(ed25519.KeyType())),
	)
	require.ErrorIs(t, err, crypto.ErrKeyNotAccepted)
	// The DID and the document it resolved to are well-formed: declining the key algorithm is
	// the caller's policy, not a syntax problem, so it must not be reported as an invalid DID.
	require.NotErrorIs(t, err, did.ErrInvalidDid)
}

func TestDocument(t *testing.T) {
	// current resolved /data for did:plc:ewvi7nxzyoun6zhxrhs64oiz
	resolvedData := `{"did":"did:plc:ewvi7nxzyoun6zhxrhs64oiz","verificationMethods":{"atproto":"did:key:zQ3shunBKsXixLxKtC5qeSG9E4J5RkGN57im31pcTzbNQnm5w"},"rotationKeys":["did:key:zQ3shhCGUqDKjStzuDxPkTxN6ujddP4RkEKJJouJGRRkaLGbg","did:key:zQ3shpKnbdPx3g3CmPf5cRVTPe1HtSwVn5ish3wSnDPQCbLJK"],"alsoKnownAs":["at://atproto.com"],"services":{"atproto_pds":{"type":"AtprotoPersonalDataServer","endpoint":"https://enoki.us-east.host.bsky.network"}}}`

	// as resolved by https://plc.directory/did:plc:ewvi7nxzyoun6zhxrhs64oiz
	// the original json had an additional
	// "https://w3id.org/security/suites/secp256k1-2019/v1" context that
	// I removed as it's just wrong
	expectedJson := `
{
  "@context":[
    "https://www.w3.org/ns/did/v1",
    "https://w3id.org/security/multikey/v1"
  ],
  "id":"did:plc:ewvi7nxzyoun6zhxrhs64oiz",
  "alsoKnownAs":[
    "at://atproto.com"
  ],
  "verificationMethod":[
    {
      "id":"did:plc:ewvi7nxzyoun6zhxrhs64oiz#atproto",
      "type":"Multikey",
      "controller":"did:plc:ewvi7nxzyoun6zhxrhs64oiz",
      "publicKeyMultibase":"zQ3shunBKsXixLxKtC5qeSG9E4J5RkGN57im31pcTzbNQnm5w"
    }
  ],
  "service":[
    {
      "id":"#atproto_pds",
      "type":"AtprotoPersonalDataServer",
      "serviceEndpoint":"https://enoki.us-east.host.bsky.network"
    }
  ]
}
`

	mockClient := &MockHTTPClient{resp: resolvedData}

	d, err := did.Parse("did:plc:ewvi7nxzyoun6zhxrhs64oiz")
	require.NoError(t, err)

	doc, err := d.Document(
		did.WithHttpClient(mockClient),
		did.WithKeyPolicy(crypto.NewKeyPolicy(secp256k1.KeyType())),
	)
	require.NoError(t, err)

	docBytes, err := json.Marshal(doc)
	require.NoError(t, err)

	require.JSONEq(t, expectedJson, string(docBytes))
}

// The relationships depend on the name of the key. In particular, "atproto_kem" must not be accepted
// for signatures, even though a P-256 key is able to sign.
func TestRelationships(t *testing.T) {
	const didStr = "did:plc:ewvi7nxzyoun6zhxrhs64oiz"

	signPub, signPriv, err := secp256k1.GenerateKeyPair()
	require.NoError(t, err)
	kemPub, kemPriv, err := p256.GenerateKeyPair()
	require.NoError(t, err)
	otherPub, _, err := p256.GenerateKeyPair()
	require.NoError(t, err)

	resolvedData, err := json.Marshal(map[string]any{
		"did": didStr,
		"verificationMethods": map[string]string{
			"atproto":     "did:key:" + signPub.ToPublicKeyMultibase(),
			"atproto_kem": "did:key:" + kemPub.ToPublicKeyMultibase(),
			"other":       "did:key:" + otherPub.ToPublicKeyMultibase(),
		},
	})
	require.NoError(t, err)

	d, err := did.Parse(didStr)
	require.NoError(t, err)
	doc, err := d.Document(
		did.WithHttpClient(&MockHTTPClient{resp: string(resolvedData)}),
		did.WithKeyPolicy(crypto.NewKeyPolicy(secp256k1.KeyType(), p256.KeyType())),
	)
	require.NoError(t, err)

	msg := []byte("message")
	signSig, err := signPriv.SignToBytes(msg)
	require.NoError(t, err)
	kemSig, err := kemPriv.SignToBytes(msg)
	require.NoError(t, err)

	require.Len(t, doc.VerificationMethods(), 3)

	for relationship, methods := range map[string][]did.VerificationMethodSignature{
		"authentication":       doc.Authentication(),
		"assertion":            doc.Assertion(),
		"capabilityInvocation": doc.CapabilityInvocation(),
		"capabilityDelegation": doc.CapabilityDelegation(),
	} {
		require.Len(t, methods, 1, relationship)
		require.Equal(t, didStr+"#atproto", methods[0].ID(), relationship)

		ok, _ := did.TryAllVerifyBytes(methods, msg, signSig)
		require.True(t, ok, relationship)
		ok, _ = did.TryAllVerifyBytes(methods, msg, kemSig)
		require.False(t, ok, relationship)
	}

	require.Len(t, doc.KeyAgreement(), 1)
	require.Equal(t, didStr+"#atproto_kem", doc.KeyAgreement()[0].ID())
}

type MockHTTPClient struct {
	resp string
}

func (m *MockHTTPClient) Do(req *http.Request) (*http.Response, error) {
	return &http.Response{
		StatusCode: http.StatusOK,
		Body:       io.NopCloser(strings.NewReader(m.resp)),
	}, nil
}
