package crypto_test

import (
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
