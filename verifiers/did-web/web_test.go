package didweb

import (
	"encoding/json/v2"
	"fmt"
	"io"
	"net/http"
	"strings"
	"testing"
	"time"

	"github.com/stretchr/testify/require"

	"github.com/ucan-wg/go-did-it"
	"github.com/ucan-wg/go-did-it/crypto"
	_ "github.com/ucan-wg/go-did-it/crypto/all"
	"github.com/ucan-wg/go-did-it/crypto/ed25519"
	"github.com/ucan-wg/go-did-it/crypto/secp256k1"
	"github.com/ucan-wg/go-did-it/crypto/x25519"
	"github.com/ucan-wg/go-did-it/didtest"
	"github.com/ucan-wg/go-did-it/verifiers/methods"
	_ "github.com/ucan-wg/go-did-it/verifiers/methods/all"
)

func TestDecode(t *testing.T) {
	testcases := []struct {
		did   string
		valid bool
	}{
		{"did:web:w3c-ccg.github.io", true},
		{"did:web:w3c-ccg.github.io:user:alice", true},
		{"did:web:example.com%3A3000", true},
	}

	for _, tc := range testcases {
		t.Run(tc.did, func(t *testing.T) {
			_, err := Decode(tc.did)
			if tc.valid && err != nil {
				t.Errorf("Decode(%q) = %v, want nil", tc.did, err)
			} else if !tc.valid && err == nil {
				t.Errorf("Decode(%q) = nil, want error", tc.did)
			}
		})
	}
}

func TestIsValidHost(t *testing.T) {
	testcases := []struct {
		host  string
		valid bool
	}{
		{"example.com", true},
		{"sub.example.com", true},
		{"example.com:8080", true},
		{"w3c-ccg.github.io", true},
		{"192.168.1.1", false},
		{"invalid..com", false},
		{".example.com", false},
		{"example.com.", true},
		{"", false},
		{"just_invalid", false},
		{"-example.com", false},
		{"example.com-", false},
	}
	for _, tc := range testcases {
		t.Run(tc.host, func(t *testing.T) {
			if isValidHost(tc.host) != tc.valid {
				t.Errorf("isValidHost(%q) = %v, want %v", tc.host, isValidHost(tc.host), tc.valid)
			}
		})
	}
}

func TestResolution(t *testing.T) {
	client := &MockHTTPClient{
		url: "https://example.com/.well-known/did.json",
		resp: `{
  "@context": [
    "https://www.w3.org/ns/did/v1",
    "https://w3id.org/security/suites/ed25519-2020/v1",
    "https://w3id.org/security/suites/x25519-2020/v1"
  ],
  "id": "did:web:example.com",
  "verificationMethod": [{
    "id": "did:key:z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK#z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK",
    "type": "Ed25519VerificationKey2020",
    "controller": "did:key:z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK",
    "publicKeyMultibase": "z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK"
  }],
  "authentication": [
    "did:key:z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK#z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK"
  ],
  "assertionMethod": [
    "did:key:z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK#z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK"
  ],
  "capabilityDelegation": [
    "did:key:z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK#z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK"
  ],
  "capabilityInvocation": [
    "did:key:z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK#z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK"
  ],
  "keyAgreement": [{
    "id": "did:key:z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK#z6LSj72tK8brWgZja8NLRwPigth2T9QRiG1uH9oKZuKjdh9p",
    "type": "X25519KeyAgreementKey2020",
    "controller": "did:key:z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK",
    "publicKeyMultibase": "z6LSj72tK8brWgZja8NLRwPigth2T9QRiG1uH9oKZuKjdh9p"
  }]
}`,
	}

	d, err := Decode("did:web:example.com")
	require.NoError(t, err)

	doc, err := d.Document(did.WithHttpClient(client))
	require.NoError(t, err)

	require.Equal(t, "did:web:example.com", doc.ID())
	require.Len(t, doc.VerificationMethods(), 1)
	require.Len(t, doc.Authentication(), 1)
	require.Len(t, doc.Assertion(), 1)
	require.Len(t, doc.KeyAgreement(), 1)

	// A KeyPolicy allowing the document's algorithms: resolution succeeds.
	_, err = d.Document(
		did.WithHttpClient(client),
		did.WithKeyPolicy(crypto.NewKeyPolicy(ed25519.KeyType(), x25519.KeyType())),
	)
	require.NoError(t, err)

	// A KeyPolicy without ed25519: the document's keys are not in the set, so resolution fails.
	_, err = d.Document(
		did.WithHttpClient(client),
		did.WithKeyPolicy(crypto.NewKeyPolicy(secp256k1.KeyType())),
	)
	require.ErrorIs(t, err, crypto.ErrKeyNotAccepted)
}

func TestRetiredMethodsAndReplacement(t *testing.T) {
	old, current := didtest.PersonaAlice, didtest.PersonaBob
	client := &MockHTTPClient{
		url: "https://example.com/.well-known/did.json",
		resp: fmt.Sprintf(`{
			"@context":["https://www.w3.org/ns/did/v1"],
			"id":"did:web:example.com",
			"verificationMethod":[{
				"id":"#old", "controller":"did:web:example.com", "type":"Multikey",
				"publicKeyMultibase":%q, "revoked":"2024-01-01T00:00:00Z"
			}],
			"authentication":["#old", {
				"id":"#expired", "controller":"did:web:example.com", "type":"Ed25519VerificationKey2020",
				"publicKeyMultibase":%q, "expires":"2024-01-01T00:00:00Z"
			}, {
				"id":"#current", "controller":"did:web:example.com", "type":"Multikey",
				"publicKeyMultibase":%q
			}]
		}`, old.PubKey().ToPublicKeyMultibase(), old.PubKey().ToPublicKeyMultibase(), current.PubKey().ToPublicKeyMultibase()),
	}
	d, err := Decode("did:web:example.com")
	require.NoError(t, err)
	doc, err := d.Document(did.WithHttpClient(client))
	require.NoError(t, err)
	require.Len(t, doc.Authentication(), 3)

	message := []byte("challenge")
	oldSig, err := old.PrivKey().SignToBytes(message)
	require.NoError(t, err)
	valid, _ := did.TryAllVerifyBytes(doc.Authentication(), message, oldSig)
	require.False(t, valid)
	for i, expected := range []error{methods.ErrRevoked, methods.ErrExpired} {
		valid, err = doc.Authentication()[i].VerifyBytes(message, oldSig)
		require.ErrorIs(t, err, expected)
		require.False(t, valid)
	}

	// A signature known to predate the revocation can still be verified.
	beforeRevocation := crypto.WithTime(time.Date(2023, 12, 31, 0, 0, 0, 0, time.UTC))
	valid, method := did.TryAllVerifyBytes(doc.Authentication(), message, oldSig, beforeRevocation)
	require.True(t, valid)
	require.Equal(t, "#old", method.ID())

	sig, err := current.PrivKey().SignToBytes(message)
	require.NoError(t, err)
	valid, method = did.TryAllVerifyBytes(doc.Authentication(), message, sig)
	require.True(t, valid)
	require.Equal(t, "#current", method.ID())
	encoded, err := json.Marshal(doc)
	require.NoError(t, err)
	require.JSONEq(t, client.resp, string(encoded))
}

type MockHTTPClient struct {
	url  string
	resp string
}

func (m *MockHTTPClient) Do(req *http.Request) (*http.Response, error) {
	if req.URL.String() != m.url {
		return nil, fmt.Errorf("unexpected url: %s", req.URL.String())
	}

	return &http.Response{
		StatusCode: http.StatusOK,
		Body:       io.NopCloser(strings.NewReader(m.resp)),
	}, nil
}
