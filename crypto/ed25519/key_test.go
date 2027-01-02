package ed25519

import (
	"encoding/hex"
	"fmt"
	"testing"

	"github.com/stretchr/testify/require"

	"github.com/ucan-wg/go-did-it/crypto"
	"github.com/ucan-wg/go-did-it/crypto/_testsuite"
	"github.com/ucan-wg/go-did-it/crypto/ed25519/testvectors"
)

var harness = testsuite.TestHarness[PublicKey, PrivateKey]{
	Name:                            "ed25519",
	GenerateKeyPair:                 GenerateKeyPair,
	PublicKeyFromBytes:              PublicKeyFromBytes,
	PublicKeyFromPublicKeyMultibase: PublicKeyFromPublicKeyMultibase,
	PublicKeyFromX509DER:            PublicKeyFromX509DER,
	PublicKeyFromX509PEM:            PublicKeyFromX509PEM,
	PrivateKeyFromBytes:             PrivateKeyFromBytes,
	PrivateKeyFromPKCS8DER:          PrivateKeyFromPKCS8DER,
	PrivateKeyFromPKCS8PEM:          PrivateKeyFromPKCS8PEM,
	MultibaseCode:                   MultibaseCode,
	DefaultHash:                     crypto.SHA512,
	OtherHashes:                     nil,
	SupportsPreHashed:               false,
	PublicKeyBytesSize:              PublicKeyBytesSize,
	PrivateKeyBytesSize:             PrivateKeyBytesSize,
	SignatureBytesSize:              SignatureBytesSize,
}

func TestSuite(t *testing.T) {
	testsuite.TestSuite(t, harness)
}

func BenchmarkSuite(b *testing.B) {
	testsuite.BenchSuite(b, harness)
}

func TestWycheproofVerifyBytes(t *testing.T) {
	all, err := testvectors.Load()
	require.NoError(t, err)

	for _, v := range all {
		t.Run(fmt.Sprintf("%d-%s", v.TcId, v.Comment), func(t *testing.T) {
			pk, err := hex.DecodeString(v.PK)
			require.NoError(t, err)
			pub, err := PublicKeyFromBytes(pk)
			require.NoError(t, err)

			msg, _ := hex.DecodeString(v.Msg)
			sig, _ := hex.DecodeString(v.Sig)

			got := pub.VerifyBytes(msg, sig)

			switch v.Result {
			case "valid":
				require.True(t, got, "tcId=%d: expected valid signature to verify", v.TcId)
			case "invalid":
				require.False(t, got, "tcId=%d: expected invalid signature to be rejected", v.TcId)
			}
			// "acceptable" — implementation-defined; just check for no panic
		})
	}
}

func TestPrivateKeyFromBytesMismatch(t *testing.T) {
	pub, _, err := GenerateKeyPair()
	require.NoError(t, err)
	_, priv, err := GenerateKeyPair()
	require.NoError(t, err)

	_, err = PrivateKeyFromBytes(append(priv.Seed(), pub.ToBytes()...))
	require.ErrorContains(t, err, "public key mismatch")
}

func TestDecodeJwkPrivatePublicKey(t *testing.T) {
	other, _, err := GenerateKeyPair()
	require.NoError(t, err)
	pub, priv, err := GenerateKeyPair()
	require.NoError(t, err)
	decode := KeyType().DecodeJwkPrivate

	got, err := decode(map[string][]byte{"d": priv.Seed(), "x": pub.ToBytes()})
	require.NoError(t, err)
	require.True(t, priv.Equal(got))

	// a missing "x" is tolerated
	got, err = decode(map[string][]byte{"d": priv.Seed()})
	require.NoError(t, err)
	require.True(t, priv.Equal(got))

	_, err = decode(map[string][]byte{"d": priv.Seed(), "x": other.ToBytes()})
	require.ErrorContains(t, err, "public key mismatch")
}

// The imported key must not share memory with the input.
func TestPublicKeyFromX509DERCopy(t *testing.T) {
	pub, _, err := GenerateKeyPair()
	require.NoError(t, err)

	der := pub.ToX509DER()
	imported, err := PublicKeyFromX509DER(der)
	require.NoError(t, err)
	clear(der)
	require.True(t, pub.Equal(imported))
}
