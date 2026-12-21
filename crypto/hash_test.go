package crypto_test

import (
	"crypto/sha256"
	"testing"

	"github.com/stretchr/testify/require"
	"github.com/ucan-wg/go-varsig"

	"github.com/ucan-wg/go-did-it/crypto"
)

func TestUnknownHashString(t *testing.T) {
	h := crypto.FromVarsigHash(varsig.HashShake_256)
	require.False(t, h.Available())
	require.Contains(t, h.String(), "unknown hash value")
	require.Equal(t, "unknown hash value 999", crypto.Hash(999).String())
}

func TestDigest(t *testing.T) {
	msg := []byte("message")

	digest, err := crypto.SHA256.Digest(msg)
	require.NoError(t, err)
	expected := sha256.Sum256(msg)
	require.Equal(t, expected[:], digest)

	digest, err = crypto.PREHASHED.Digest(msg)
	require.NoError(t, err)
	require.Equal(t, msg, digest)

	for _, h := range []crypto.Hash{
		0,
		crypto.RIPEMD160, // known, but not linked into the binary
		crypto.MD5SHA1,   // known, but has no implementation
		crypto.Hash(999), // unknown
	} {
		_, err = h.Digest(msg)
		require.Error(t, err, h.String())
	}
}
