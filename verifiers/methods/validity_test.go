package methods_test

import (
	"encoding/json/v2"
	"fmt"
	"slices"
	"testing"
	"time"

	"github.com/stretchr/testify/require"

	"github.com/ucan-wg/go-did-it"
	"github.com/ucan-wg/go-did-it/crypto"
	"github.com/ucan-wg/go-did-it/crypto/ed25519"
	"github.com/ucan-wg/go-did-it/crypto/p256"
	"github.com/ucan-wg/go-did-it/crypto/secp256k1"
	"github.com/ucan-wg/go-did-it/crypto/x25519"
	"github.com/ucan-wg/go-did-it/didtest"
	"github.com/ucan-wg/go-did-it/verifiers/methods"
	ed25519vm "github.com/ucan-wg/go-did-it/verifiers/methods/ed25519"
	"github.com/ucan-wg/go-did-it/verifiers/methods/jsonwebkey"
	"github.com/ucan-wg/go-did-it/verifiers/methods/multikey"
	p256vm "github.com/ucan-wg/go-did-it/verifiers/methods/p256"
	secp256k1vm "github.com/ucan-wg/go-did-it/verifiers/methods/secp256k1"
	x25519vm "github.com/ucan-wg/go-did-it/verifiers/methods/x25519"
)

// A registered decoder can predate support for revocation and expiration.
type legacyMethod struct{ did.VerificationMethod }

func TestUnsupportedDeadlines(t *testing.T) {
	methods.Register("Legacy", func([]byte, *crypto.KeyPolicy) (did.VerificationMethod, error) {
		return legacyMethod{}, nil
	})
	_, err := methods.UnmarshalJSON([]byte(`{"type":"Legacy"}`), nil)
	require.NoError(t, err)
	for _, field := range []string{"revoked", "expires"} {
		data := fmt.Sprintf(`{"type":"Legacy", %q:"2024-01-02T03:04:05Z"}`, field)
		_, err := methods.UnmarshalJSON([]byte(data), nil)
		require.Error(t, err)
	}
}

func TestRevokedMethods(t *testing.T) {
	controller := didtest.PersonaAlice.DID()
	ed, _, err := ed25519.GenerateKeyPair()
	require.NoError(t, err)
	p, pPriv, err := p256.GenerateKeyPair()
	require.NoError(t, err)
	secp, secpPriv, err := secp256k1.GenerateKeyPair()
	require.NoError(t, err)
	x, xPriv, err := x25519.GenerateKeyPair()
	require.NoError(t, err)
	privs := []crypto.PrivateKeyKeyExchange{pPriv, secpPriv, xPriv}
	policy := crypto.NewKeyPolicy(ed25519.KeyType(), p256.KeyType(), secp256k1.KeyType(), x25519.KeyType())

	for _, method := range []did.VerificationMethod{
		ed25519vm.NewVerificationKey2018("#key", ed, controller),
		ed25519vm.NewVerificationKey2020("#key", ed, controller),
		jsonwebkey.NewJsonWebKey2020("#key", p, controller),
		multikey.NewMultiKey("#key", p, controller),
		p256vm.NewKey2021("#key", p, controller),
		secp256k1vm.NewRecoveryMethod2020FromHex("#key", secp, controller),
		secp256k1vm.NewVerificationKey2019("#key", secp, controller),
		x25519vm.NewKeyAgreementKey2019("#key", x, controller),
		x25519vm.NewKeyAgreementKey2020("#key", x, controller),
	} {
		t.Run(method.Type(), func(t *testing.T) {
			original, err := json.Marshal(method)
			require.NoError(t, err)
			var fields map[string]any
			require.NoError(t, json.Unmarshal(original, &fields))
			fields["revoked"] = "2024-01-02T03:04:05.12+02:00"
			fields["expires"] = "2099-12-31T23:59:59Z"
			data, err := json.Marshal(fields)
			require.NoError(t, err)
			decoded, err := methods.UnmarshalJSON(data, policy)
			require.NoError(t, err)

			revoked := time.Date(2024, 1, 2, 1, 4, 5, 120_000_000, time.UTC)
			expires := time.Date(2099, 12, 31, 23, 59, 59, 0, time.UTC)
			checker := decoded.(methods.ValidityChecker)
			require.NoError(t, checker.CheckValidity(revoked.Add(-time.Nanosecond)))
			require.ErrorIs(t, checker.CheckValidity(revoked), methods.ErrRevoked)
			require.ErrorIs(t, checker.CheckValidity(expires), methods.ErrRevoked)
			// An uninitialized time must not reactivate the method.
			require.ErrorIs(t, checker.CheckValidity(time.Time{}), methods.ErrRevoked)

			// Refuse use before processing any signature or performing key agreement.
			if sig, ok := decoded.(did.VerificationMethodSignature); ok {
				for _, verify := range []func([]byte, []byte, ...crypto.SigningOption) (bool, error){sig.VerifyBytes, sig.VerifyASN1} {
					for _, opts := range [][]crypto.SigningOption{nil, {crypto.WithTime(time.Time{})}, {crypto.WithTime(revoked)}} {
						valid, err := verify(nil, nil, opts...)
						require.ErrorIs(t, err, methods.ErrRevoked)
						require.False(t, valid)
					}
					valid, err := verify(nil, nil, crypto.WithTime(revoked.Add(-time.Nanosecond)))
					require.NotErrorIs(t, err, methods.ErrRevoked)
					require.False(t, valid)
				}
			}
			if agreement, ok := decoded.(did.VerificationMethodKeyAgreement); ok {
				// Use a key that the method accepts when it has no deadline.
				i := slices.IndexFunc(privs, method.(did.VerificationMethodKeyAgreement).PrivateKeyIsCompatible)
				require.NotEqual(t, -1, i)
				require.False(t, agreement.PrivateKeyIsCompatible(privs[i]))
				key, err := agreement.KeyExchange(privs[i])
				require.ErrorIs(t, err, methods.ErrRevoked)
				require.Nil(t, key)
			}
			encoded, err := json.Marshal(decoded)
			require.NoError(t, err)
			require.JSONEq(t, string(data), string(encoded))
		})
	}
}
