package multikey_test

import (
	"encoding/json/v2"
	"fmt"
	"strings"
	"testing"
	"testing/synctest"
	"time"

	"github.com/stretchr/testify/require"

	"github.com/ucan-wg/go-did-it/crypto"
	"github.com/ucan-wg/go-did-it/crypto/ed25519"
	"github.com/ucan-wg/go-did-it/crypto/p256"
	_ "github.com/ucan-wg/go-did-it/verifiers/did-key"
	methods "github.com/ucan-wg/go-did-it/verifiers/methods"
	"github.com/ucan-wg/go-did-it/verifiers/methods/multikey"
)

const multikeyJson = `{
	"id": "did:key:z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK#z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK",
	"type": "Multikey",
	"controller": "did:key:z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK",
	"publicKeyMultibase": "z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK"
}`

func TestJsonRoundTrip(t *testing.T) {
	mk, err := multikey.NewMultiKeyFromJSON([]byte(multikeyJson), crypto.NewKeyPolicy(ed25519.KeyType()))
	require.NoError(t, err)

	bytes, err := json.Marshal(mk)
	require.NoError(t, err)
	require.JSONEq(t, multikeyJson, string(bytes))
}

// json.Unmarshal must fail rather than quietly produce an empty verification method.
func TestUnmarshalJSONRefused(t *testing.T) {
	var mk multikey.MultiKey
	err := json.Unmarshal([]byte(multikeyJson), &mk)
	require.ErrorIs(t, err, methods.ErrDirectUnmarshal)
}

func TestKeyPolicyEnforcement(t *testing.T) {
	_, err := multikey.NewMultiKeyFromJSON([]byte(multikeyJson), crypto.NewKeyPolicy())
	require.ErrorIs(t, err, crypto.ErrKeyNotAccepted)
}

func TestCachedMethodRevocation(t *testing.T) {
	synctest.Test(t, func(t *testing.T) {
		pub, priv, err := p256.GenerateKeyPair()
		require.NoError(t, err)
		message := []byte("challenge")
		sig, err := priv.SignToBytes(message)
		require.NoError(t, err)

		deadline := time.Now().Add(time.Hour + 123*time.Millisecond).In(time.FixedZone("test", 2*60*60))
		data := fmt.Sprintf(`{
			"id":"did:example:123#key", "type":"Multikey", "controller":"did:example:123",
			"publicKeyMultibase":%q, "revoked":%q
		}`, pub.ToPublicKeyMultibase(), deadline.Format(time.RFC3339Nano))
		method, err := multikey.NewMultiKeyFromJSON([]byte(data), crypto.NewKeyPolicy(p256.KeyType()))
		require.NoError(t, err)

		ok, err := method.VerifyBytes(message, sig)
		require.NoError(t, err)
		require.True(t, ok)

		time.Sleep(time.Until(deadline))
		ok, err = method.VerifyBytes(message, sig)
		require.ErrorIs(t, err, methods.ErrRevoked)
		require.False(t, ok)

		// WithTime is the only option that can be combined with WithVarsig, in any order.
		varsig, err := crypto.WithVarsig(priv.Varsig())
		require.NoError(t, err)
		before := crypto.WithTime(deadline.Add(-time.Nanosecond))
		for _, opts := range [][]crypto.SigningOption{{before}, {varsig, before}, {before, varsig}} {
			ok, err = method.VerifyBytes(message, sig, opts...)
			require.NoError(t, err)
			require.True(t, ok)
		}
	})
}

func TestInvalidDeadlines(t *testing.T) {
	policy := crypto.NewKeyPolicy(ed25519.KeyType())
	for _, field := range []string{"revoked", "expires"} {
		t.Run(field, func(t *testing.T) {
			for _, value := range []string{
				`null`, `false`, `123`, `""`, `"2024-01-02"`, `"2024-01-02T03:04:05"`,
				`"2024-02-31T03:04:05Z"`, `"2024-01-02T3:04:05Z"`, `"2024-01-02T03:04:05,1Z"`,
				`"2024-01-02T03:04:05+14:01"`, `"2024-01-02T03:04:05+01:60"`,
				`"2024-01-02T03:04:05Z","` + field + `":"2099-01-02T03:04:05Z"`,
			} {
				data := fmt.Sprintf(`%s, %q:%s}`, strings.TrimSuffix(multikeyJson, "}"), field, value)
				_, err := multikey.NewMultiKeyFromJSON([]byte(data), policy)
				require.Error(t, err, "%s = %s", field, value)
			}
		})
	}
}
