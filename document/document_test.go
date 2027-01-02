package document

import (
	"bytes"
	"encoding/json/jsontext"
	"encoding/json/v2"
	"fmt"
	"strings"
	"testing"
	"testing/synctest"
	"time"

	"github.com/stretchr/testify/require"

	"github.com/ucan-wg/go-did-it"
	"github.com/ucan-wg/go-did-it/crypto"
	_ "github.com/ucan-wg/go-did-it/crypto/all"
	"github.com/ucan-wg/go-did-it/crypto/ed25519"
	"github.com/ucan-wg/go-did-it/crypto/p256"
	"github.com/ucan-wg/go-did-it/didtest"
	_ "github.com/ucan-wg/go-did-it/verifiers/did-key"
	"github.com/ucan-wg/go-did-it/verifiers/methods"
	"github.com/ucan-wg/go-did-it/verifiers/methods/ed25519"
	"github.com/ucan-wg/go-did-it/verifiers/methods/jsonwebkey"
	"github.com/ucan-wg/go-did-it/verifiers/methods/x25519"
)

func TestRoundTrip(t *testing.T) {
	for _, tc := range []struct {
		name      string
		strDoc    string
		assertion func(t *testing.T, doc *Document)
	}{
		{
			name:   "ed25519",
			strDoc: ed25519Doc,
			assertion: func(t *testing.T, doc *Document) {
				require.Equal(t, "did:key:z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK", doc.ID())
				require.Equal(t, ed25519vm.Type2020, doc.Authentication()[0].Type())
				require.Equal(t, ed25519vm.Type2020, doc.Assertion()[0].Type())
				require.Equal(t, x25519vm.Type2020, doc.KeyAgreement()[0].Type())
				require.Equal(t, ed25519vm.Type2020, doc.CapabilityInvocation()[0].Type())
				require.Equal(t, ed25519vm.Type2020, doc.CapabilityDelegation()[0].Type())
			},
		},
		{
			name:   "jsonWebKey",
			strDoc: jsonWebKeyDoc,
			assertion: func(t *testing.T, doc *Document) {
				require.Equal(t, "did:example:123", doc.ID())
				require.Len(t, doc.VerificationMethods(), 6)
				require.Equal(t, jsonwebkey.Type, doc.verificationMethods["did:example:123#_Qq0UL2Fq651Q0Fjd6TvnYE-faHiOpRlPVQcY_-tA4A"].Type())
				require.Equal(t, jsonwebkey.Type, doc.verificationMethods["did:example:123#4SZ-StXrp5Yd4_4rxHVTCYTHyt4zyPfN1fIuYsm6k3A"].Type())
				require.Equal(t, jsonwebkey.Type, doc.verificationMethods["did:example:123#n4cQ-I_WkHMcwXBJa7IHkYu8CMfdNcZKnKsOrnHLpFs"].Type())
				require.Equal(t, jsonwebkey.Type, doc.verificationMethods["did:example:123#_TKzHv2jFIyvdTGF1Dsgwngfdg3SH6TpDv0Ta1aOEkw"].Type())
				require.Equal(t, jsonwebkey.Type, doc.verificationMethods["did:example:123#8wgRfY3sWmzoeAL-78-oALNvNj67ZlQxd1ss_NX1hZY"].Type())
				require.Equal(t, jsonwebkey.Type, doc.verificationMethods["did:example:123#NjQ6Y_ZMj6IUK_XkgCDwtKHlNTUTVjEYOWZtxhp1n-E"].Type())
			},
		},
		{
			name:   "plc",
			strDoc: plcDoc,
			assertion: func(t *testing.T, doc *Document) {
				require.Equal(t, "did:plc:ewvi7nxzyoun6zhxrhs64oiz", doc.ID())
				require.Len(t, doc.VerificationMethods(), 1)
				require.Len(t, doc.Services(), 1)
			},
		},
	} {
		t.Run(tc.name, func(t *testing.T) {
			doc, err := FromJsonBytes([]byte(tc.strDoc), nil)
			require.NoError(t, err)

			tc.assertion(t, doc)

			roundtrip, err := json.Marshal(doc)
			require.NoError(t, err)
			requireDocEqual(t, tc.strDoc, string(roundtrip))
		})
	}
}

// TestStrictDecoding locks in the json/v2 decoding rules that encoding/json (v1) didn't enforce.
// Each tampered document would otherwise decode fine: duplicated members repeat the same value,
// so only the strictness itself can reject them.
func TestStrictDecoding(t *testing.T) {
	const vmType = `"type": "Ed25519VerificationKey2020"`
	const topId = `"id": "did:key:z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK",`

	for _, tc := range []struct {
		name    string
		old     string
		new     string
		checkFn func(t *testing.T, err error)
	}{
		{
			// v1 kept the last value, so a registry dispatch and the per-type decoder could disagree
			name:    "duplicate member in a verification method",
			old:     vmType,
			new:     vmType + ", " + vmType,
			checkFn: requireDuplicateName,
		},
		{
			name:    "duplicate member with an escaped name",
			old:     vmType,
			new:     vmType + `, "t\u0079pe": "Ed25519VerificationKey2020"`,
			checkFn: requireDuplicateName,
		},
		{
			name:    "duplicate top-level member",
			old:     topId,
			new:     topId + " " + topId,
			checkFn: requireDuplicateName,
		},
		{
			// v1 matched member names case-insensitively
			name: "member name with a different case",
			old:  vmType,
			new:  `"TYPE": "Ed25519VerificationKey2020"`,
			checkFn: func(t *testing.T, err error) {
				require.ErrorContains(t, err, "unknown verification type")
			},
		},
		{
			name:    "invalid UTF-8",
			old:     `"https://www.w3.org/ns/did/v1"`,
			new:     "\"https://www.w3.org/ns/did/v1\xff\"",
			checkFn: requireSyntacticError,
		},
	} {
		t.Run(tc.name, func(t *testing.T) {
			tampered := strings.Replace(ed25519Doc, tc.old, tc.new, 1)
			require.NotEqual(t, ed25519Doc, tampered, "tampering didn't apply")

			_, err := FromJsonBytes([]byte(tampered), nil)
			tc.checkFn(t, err)

			_, err = FromJsonReader(strings.NewReader(tampered), nil)
			tc.checkFn(t, err)
		})
	}

	t.Run("trailing data after the document", func(t *testing.T) {
		_, err := FromJsonReader(strings.NewReader(ed25519Doc+`{"id": "did:key:z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK"}`), nil)
		requireSyntacticError(t, err)
	})
}

func requireDuplicateName(t *testing.T, err error) {
	t.Helper()
	require.ErrorIs(t, err, jsontext.ErrDuplicateName)
}

func requireSyntacticError(t *testing.T, err error) {
	t.Helper()
	var synErr *jsontext.SyntacticError
	require.ErrorAs(t, err, &synErr)
}

const ed25519Doc = `
{
  "@context": [
    "https://www.w3.org/ns/did/v1",
    "https://w3id.org/security/suites/ed25519-2020/v1",
    "https://w3id.org/security/suites/x25519-2020/v1"
  ],
  "id": "did:key:z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK",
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
}
`

const jsonWebKeyDoc = `
{
  "@context": ["https://www.w3.org/ns/did/v1", "https://w3id.org/security/suites/jws-2020/v1"],
  "id": "did:example:123",
  "verificationMethod": [
    {
      "id": "did:example:123#_Qq0UL2Fq651Q0Fjd6TvnYE-faHiOpRlPVQcY_-tA4A",
      "type": "JsonWebKey2020",
      "controller": "did:example:123",
      "publicKeyJwk": {
        "kty": "OKP",
        "crv": "Ed25519",
        "x": "VCpo2LMLhn6iWku8MKvSLg2ZAoC-nlOyPVQaO3FxVeQ"
      }
    },
    {
      "id": "did:example:123#4SZ-StXrp5Yd4_4rxHVTCYTHyt4zyPfN1fIuYsm6k3A",
      "type": "JsonWebKey2020",
      "controller": "did:example:123",
      "publicKeyJwk": {
        "kty": "EC",
        "crv": "secp256k1",
        "x": "Z4Y3NNOxv0J6tCgqOBFnHnaZhJF6LdulT7z8A-2D5_8",
        "y": "i5a2NtJoUKXkLm6q8nOEu9WOkso1Ag6FTUT6k_LMnGk"
      }
    },
    {
      "id": "did:example:123#n4cQ-I_WkHMcwXBJa7IHkYu8CMfdNcZKnKsOrnHLpFs",
      "type": "JsonWebKey2020",
      "controller": "did:example:123",
      "publicKeyJwk": {
        "kty": "RSA",
        "e": "AQAB",
        "n": "omwsC1AqEk6whvxyOltCFWheSQvv1MExu5RLCMT4jVk9khJKv8JeMXWe3bWHatjPskdf2dlaGkW5QjtOnUKL742mvr4tCldKS3ULIaT1hJInMHHxj2gcubO6eEegACQ4QSu9LO0H-LM_L3DsRABB7Qja8HecpyuspW1Tu_DbqxcSnwendamwL52V17eKhlO4uXwv2HFlxufFHM0KmCJujIKyAxjD_m3q__IiHUVHD1tDIEvLPhG9Azsn3j95d-saIgZzPLhQFiKluGvsjrSkYU5pXVWIsV-B2jtLeeLC14XcYxWDUJ0qVopxkBvdlERcNtgF4dvW4X00EHj4vCljFw"
      }
    },
    {
      "id": "did:example:123#_TKzHv2jFIyvdTGF1Dsgwngfdg3SH6TpDv0Ta1aOEkw",
      "type": "JsonWebKey2020",
      "controller": "did:example:123",
      "publicKeyJwk": {
        "kty": "EC",
        "crv": "P-256",
        "x": "38M1FDts7Oea7urmseiugGW7tWc3mLpJh6rKe7xINZ8",
        "y": "nDQW6XZ7b_u2Sy9slofYLlG03sOEoug3I0aAPQ0exs4"
      }
    },
    {
      "id": "did:example:123#8wgRfY3sWmzoeAL-78-oALNvNj67ZlQxd1ss_NX1hZY",
      "type": "JsonWebKey2020",
      "controller": "did:example:123",
      "publicKeyJwk": {
        "kty": "EC",
        "crv": "P-384",
        "x": "GnLl6mDti7a2VUIZP5w6pcRX8q5nvEIgB3Q_5RI2p9F_QVsaAlDN7IG68Jn0dS_F",
        "y": "jq4QoAHKiIzezDp88s_cxSPXtuXYFliuCGndgU4Qp8l91xzD1spCmFIzQgVjqvcP"
      }
    },
    {
      "id": "did:example:123#NjQ6Y_ZMj6IUK_XkgCDwtKHlNTUTVjEYOWZtxhp1n-E",
      "type": "JsonWebKey2020",
      "controller": "did:example:123",
      "publicKeyJwk": {
        "kty": "EC",
        "crv": "P-521",
        "x": "AVlZG23LyXYwlbjbGPMxZbHmJpDSu-IvpuKigEN2pzgWtSo--Rwd-n78nrWnZzeDc187Ln3qHlw5LRGrX4qgLQ-y",
        "y": "ANIbFeRdPHf1WYMCUjcPz-ZhecZFybOqLIJjVOlLETH7uPlyG0gEoMWnIZXhQVypPy_HtUiUzdnSEPAylYhHBTX2"
      }
    }
  ],
  "authentication": [
    "did:example:123#_Qq0UL2Fq651Q0Fjd6TvnYE-faHiOpRlPVQcY_-tA4A",
    "did:example:123#4SZ-StXrp5Yd4_4rxHVTCYTHyt4zyPfN1fIuYsm6k3A",
    "did:example:123#n4cQ-I_WkHMcwXBJa7IHkYu8CMfdNcZKnKsOrnHLpFs",
    "did:example:123#_TKzHv2jFIyvdTGF1Dsgwngfdg3SH6TpDv0Ta1aOEkw",
    "did:example:123#8wgRfY3sWmzoeAL-78-oALNvNj67ZlQxd1ss_NX1hZY",
    "did:example:123#NjQ6Y_ZMj6IUK_XkgCDwtKHlNTUTVjEYOWZtxhp1n-E"
  ],
  "assertionMethod": [
    "did:example:123#_Qq0UL2Fq651Q0Fjd6TvnYE-faHiOpRlPVQcY_-tA4A",
    "did:example:123#4SZ-StXrp5Yd4_4rxHVTCYTHyt4zyPfN1fIuYsm6k3A",
    "did:example:123#n4cQ-I_WkHMcwXBJa7IHkYu8CMfdNcZKnKsOrnHLpFs",
    "did:example:123#_TKzHv2jFIyvdTGF1Dsgwngfdg3SH6TpDv0Ta1aOEkw",
    "did:example:123#8wgRfY3sWmzoeAL-78-oALNvNj67ZlQxd1ss_NX1hZY",
    "did:example:123#NjQ6Y_ZMj6IUK_XkgCDwtKHlNTUTVjEYOWZtxhp1n-E"
  ],
  "capabilityDelegation": [
    "did:example:123#_Qq0UL2Fq651Q0Fjd6TvnYE-faHiOpRlPVQcY_-tA4A",
    "did:example:123#4SZ-StXrp5Yd4_4rxHVTCYTHyt4zyPfN1fIuYsm6k3A",
    "did:example:123#n4cQ-I_WkHMcwXBJa7IHkYu8CMfdNcZKnKsOrnHLpFs",
    "did:example:123#_TKzHv2jFIyvdTGF1Dsgwngfdg3SH6TpDv0Ta1aOEkw",
    "did:example:123#8wgRfY3sWmzoeAL-78-oALNvNj67ZlQxd1ss_NX1hZY",
    "did:example:123#NjQ6Y_ZMj6IUK_XkgCDwtKHlNTUTVjEYOWZtxhp1n-E"
  ],
  "capabilityInvocation": [
    "did:example:123#_Qq0UL2Fq651Q0Fjd6TvnYE-faHiOpRlPVQcY_-tA4A",
    "did:example:123#4SZ-StXrp5Yd4_4rxHVTCYTHyt4zyPfN1fIuYsm6k3A",
    "did:example:123#n4cQ-I_WkHMcwXBJa7IHkYu8CMfdNcZKnKsOrnHLpFs",
    "did:example:123#_TKzHv2jFIyvdTGF1Dsgwngfdg3SH6TpDv0Ta1aOEkw",
    "did:example:123#8wgRfY3sWmzoeAL-78-oALNvNj67ZlQxd1ss_NX1hZY",
    "did:example:123#NjQ6Y_ZMj6IUK_XkgCDwtKHlNTUTVjEYOWZtxhp1n-E"
  ]
}
`

const plcDoc = `{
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
}`

// requireDocEqual compare two DID JSON document but ignore the ordering inside arrays of VerificationMethods
func requireDocEqual(t *testing.T, expected, actual string) {
	propsExpected := map[string]jsontext.Value{}
	require.NoError(t, json.Unmarshal([]byte(expected), &propsExpected))
	propsActual := map[string]jsontext.Value{}
	require.NoError(t, json.Unmarshal([]byte(actual), &propsActual))

	require.Equal(t, len(propsExpected), len(propsActual))

	for k, v := range propsExpected {
		switch k {
		case "authentication",
			"assertionMethod",
			"capabilityDelegation",
			"capabilityInvocation",
			"verificationMethod":
			var arrayExpected, arrayActual any
			require.NoError(t, json.Unmarshal(propsExpected[k], &arrayExpected))
			require.NoError(t, json.Unmarshal(v, &arrayActual))
			require.ElementsMatch(t, arrayExpected, arrayActual, "--> on property \"%s\"", k)
			delete(propsExpected, k)
			delete(propsActual, k)
		default:
			require.JSONEq(t, string(v), string(propsActual[k]), "--> on property \"%s\"", k)
		}
	}
}

func TestEmbeddedDeadlineRoundTrip(t *testing.T) {
	key := didtest.PersonaAlice.PubKey().ToPublicKeyMultibase()
	data := fmt.Sprintf(`{
		"@context":["https://www.w3.org/ns/did/v1"],
		"id":"did:example:123",
		"authentication":[{
			"id":"#key", "controller":"did:example:123", "type":"Multikey",
			"publicKeyMultibase":%q, "revoked":"2024-01-01T00:00:00Z"
		}]
	}`, key)
	doc, err := FromJsonBytes([]byte(data), nil)
	require.NoError(t, err)
	requireRevoked := func(doc *Document) {
		require.Len(t, doc.Authentication(), 1)
		_, err := doc.Authentication()[0].VerifyBytes(nil, nil)
		require.ErrorIs(t, err, methods.ErrRevoked)
	}
	requireRevoked(doc)
	encoded, err := json.Marshal(doc)
	require.NoError(t, err)
	require.JSONEq(t, data, string(encoded))
	reparsed, err := FromJsonBytes(encoded, nil)
	require.NoError(t, err)
	requireRevoked(reparsed)
}

// An ID must always designate the same method, otherwise the accepted key could change after a round trip.
func TestRepeatedMethodID(t *testing.T) {
	method := func(id string, persona didtest.Persona, extra string) string {
		return fmt.Sprintf(`{"id":%q, "controller":"did:example:123", "type":"Multikey", "publicKeyMultibase":%q%s}`,
			id, persona.PubKey().ToPublicKeyMultibase(), extra)
	}
	alice := method("#key", didtest.PersonaAlice, "")
	absolute := method("did:example:123#key", didtest.PersonaAlice, "")
	bob := method("#key", didtest.PersonaBob, "")

	for _, tc := range []struct {
		name string
		body string
	}{
		{"both top-level", `"verificationMethod":[` + alice + `,` + bob + `]`},
		{"top-level and embedded", `"verificationMethod":[` + alice + `], "authentication":[` + bob + `]`},
		{"embedded in two relationships", `"authentication":[` + alice + `], "assertionMethod":[` + bob + `]`},
		{"revoked only once", `"verificationMethod":[` + alice + `], "authentication":[` +
			method("#key", didtest.PersonaAlice, `, "revoked":"2024-01-01T00:00:00Z"`) + `]`},
		{"relative and absolute ID", `"verificationMethod":[` + alice + `], "authentication":[` +
			method("did:example:123#key", didtest.PersonaBob, "") + `]`},
		{"absolute and revoked relative ID", `"verificationMethod":[` + absolute + `], "authentication":[` +
			method("#key", didtest.PersonaAlice, `, "revoked":"2024-01-01T00:00:00Z"`) + `]`},
		{"third definition differs", `"verificationMethod":[` + alice + `], "authentication":[` + absolute + `], "assertionMethod":[` + bob + `]`},
	} {
		t.Run(tc.name, func(t *testing.T) {
			_, err := FromJsonBytes([]byte(`{"id":"did:example:123", `+tc.body+`}`), nil)
			require.ErrorContains(t, err, `conflicting definitions for the verification method "did:example:123#key"`)
		})
	}

	for _, tc := range []struct {
		name     string
		topLevel string
		embedded string
	}{
		{"relative ID first", "#key", "did:example:123#key"},
		{"absolute ID first", "did:example:123#key", "#key"},
	} {
		t.Run(tc.name, func(t *testing.T) {
			data := `{"id":"did:example:123", "verificationMethod":[` + method(tc.topLevel, didtest.PersonaAlice, "") +
				`], "authentication":[` + method(tc.embedded, didtest.PersonaAlice, "") + `]}`
			doc, err := FromJsonBytes([]byte(data), nil)
			require.NoError(t, err)
			encoded, err := json.Marshal(doc)
			require.NoError(t, err)
			reparsed, err := FromJsonReader(bytes.NewReader(encoded), nil)
			require.NoError(t, err)
			for _, doc := range []*Document{doc, reparsed} {
				require.Contains(t, doc.VerificationMethods(), tc.topLevel)
				require.Len(t, doc.Authentication(), 1)
				require.Equal(t, tc.embedded, doc.Authentication()[0].ID())
			}
		})
	}

	t.Run("another DID with the same fragment", func(t *testing.T) {
		other := method("did:example:1234#key", didtest.PersonaBob, "")
		_, err := FromJsonBytes([]byte(`{"id":"did:example:123", "verificationMethod":[`+alice+`,`+other+`]}`), nil)
		require.NoError(t, err)
	})

	t.Run("identical definitions", func(t *testing.T) {
		// same definition as alice, with the members in another order and an ignored one
		reordered := fmt.Sprintf(`{"publicKeyMultibase":%q, "type":"Multikey", "controller":"did:example:123", "id":"#key", "ignored":1}`,
			didtest.PersonaAlice.PubKey().ToPublicKeyMultibase())
		doc, err := FromJsonBytes([]byte(`{"id":"did:example:123",
			"verificationMethod":[`+alice+`], "authentication":[`+reordered+`], "assertionMethod":[`+alice+`]}`), nil)
		require.NoError(t, err)
		encoded, err := json.Marshal(doc)
		require.NoError(t, err)
		reparsed, err := FromJsonBytes(encoded, nil)
		require.NoError(t, err)

		msg := []byte("message")
		sig, err := didtest.PersonaAlice.PrivKey().SignToBytes(msg)
		require.NoError(t, err)
		for _, doc := range []*Document{doc, reparsed} {
			ok, _ := did.TryAllVerifyBytes(doc.Authentication(), msg, sig)
			require.True(t, ok)
			ok, _ = did.TryAllVerifyBytes(doc.Assertion(), msg, sig)
			require.True(t, ok)
		}
	})
}

func TestUniqueMethodDoesNotRequireEncoding(t *testing.T) {
	// This key supports verification but doesn't expose JwkParams for serialization.
	type verifyingKey struct{ crypto.PublicKeySigningBytes }
	kt := ed25519.KeyType()
	kt.DecodeJwkPublic = func(params map[string][]byte) (crypto.PublicKey, error) {
		pub, err := ed25519.PublicKeyFromBytes(params["x"])
		if err != nil {
			return nil, err
		}
		return verifyingKey{pub}, nil
	}

	alice := didtest.PersonaAlice
	method, err := json.Marshal(jsonwebkey.NewJsonWebKey2020("#key", alice.PubKey(), alice.DID()))
	require.NoError(t, err)
	data := `{"id":"did:example:123", "verificationMethod":[` + string(method) + `], "authentication":["#key"]}`
	doc, err := FromJsonBytes([]byte(data), crypto.NewKeyPolicy(kt))
	require.NoError(t, err)
	msg := []byte("message")
	sig, err := alice.PrivKey().SignToBytes(msg)
	require.NoError(t, err)
	ok, _ := did.TryAllVerifyBytes(doc.Authentication(), msg, sig)
	require.True(t, ok)
}

func TestRelationshipExpiration(t *testing.T) {
	synctest.Test(t, func(t *testing.T) {
		pub, priv, err := p256.GenerateKeyPair()
		require.NoError(t, err)
		deadline := time.Now().Add(time.Hour)
		data := fmt.Sprintf(`{
			"@context":["https://www.w3.org/ns/did/v1"],
			"id":"did:example:123",
			"verificationMethod":[{
				"id":"#key", "controller":"did:example:123", "type":"Multikey",
				"publicKeyMultibase":%q, "expires":%q, "revoked":%q
			}],
			"authentication":["#key"], "assertionMethod":["#key"],
			"keyAgreement":["#key"], "capabilityInvocation":["#key"],
			"capabilityDelegation":["#key"]
		}`, pub.ToPublicKeyMultibase(), deadline.Format(time.RFC3339), deadline.Add(time.Hour).Format(time.RFC3339))
		policy := crypto.NewKeyPolicy(p256.KeyType())
		doc, err := FromJsonBytes([]byte(data), policy)
		require.NoError(t, err)
		message := []byte("challenge")
		sig, err := priv.SignToASN1(message)
		require.NoError(t, err)

		// The document always reports the method, which can only be used until the deadline.
		requireActive := func(doc *Document, active bool, opts ...crypto.SigningOption) {
			t.Helper()
			require.Contains(t, doc.VerificationMethods(), "#key")
			for _, relationship := range [][]did.VerificationMethodSignature{
				doc.Authentication(), doc.Assertion(), doc.CapabilityInvocation(), doc.CapabilityDelegation(),
			} {
				require.Len(t, relationship, 1)
				ok, _ := did.TryAllVerifyASN1(relationship, message, sig, opts...)
				require.Equal(t, active, ok)
			}
		}

		time.Sleep(time.Until(deadline) - time.Nanosecond)
		requireActive(doc, true)
		requireActive(doc, false, crypto.WithTime(deadline))
		_, _, err = did.FindMatchingKeyAgreement(doc.KeyAgreement(), priv)
		require.NoError(t, err)

		time.Sleep(time.Nanosecond)
		requireActive(doc, false)
		requireActive(doc, true, crypto.WithTime(deadline.Add(-time.Nanosecond)))
		require.Len(t, doc.KeyAgreement(), 1)
		_, _, err = did.FindMatchingKeyAgreement(doc.KeyAgreement(), priv)
		require.Error(t, err)
		key, err := doc.KeyAgreement()[0].KeyExchange(priv)
		require.ErrorIs(t, err, methods.ErrExpired)
		require.Nil(t, key)

		encoded, err := json.Marshal(doc)
		require.NoError(t, err)
		require.JSONEq(t, data, string(encoded))
		reparsed, err := FromJsonBytes(encoded, policy)
		require.NoError(t, err)
		requireActive(reparsed, false)
	})
}
