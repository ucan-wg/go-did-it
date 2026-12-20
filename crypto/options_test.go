package crypto_test

import (
	"testing"
	"testing/synctest"
	"time"

	"github.com/stretchr/testify/require"
	"github.com/ucan-wg/go-varsig"

	"github.com/ucan-wg/go-did-it/crypto"
)

func TestWithTime(t *testing.T) {
	synctest.Test(t, func(t *testing.T) {
		timeOrNow := func(opts ...crypto.SigningOption) time.Time {
			return crypto.CollectSigningOptions(opts).TimeOrNow()
		}
		past := time.Now().Add(-time.Hour)
		require.Equal(t, time.Now(), timeOrNow())
		require.Equal(t, past, timeOrNow(crypto.WithTime(past)))
		// An uninitialized time means now, not year 1.
		require.Equal(t, time.Now(), timeOrNow(crypto.WithTime(time.Time{})))
	})
}

// customVarsig is a type that we don't know, as a custom varsig.Registry can produce.
type customVarsig struct{ varsig.Varsig }

func TestWithVarsigUnsupported(t *testing.T) {
	require.False(t, crypto.MD4.Available(), "this test needs a hash not linked into the binary")

	p256WithHash := func(hash varsig.Hash) varsig.Varsig {
		return varsig.NewECDSAVarsig(varsig.CurveP256, hash, varsig.PayloadEncodingVerbatim)
	}
	_, err := crypto.WithVarsig(p256WithHash(varsig.HashSha2_256))
	require.NoError(t, err)

	for name, vsig := range map[string]varsig.Varsig{
		"hash not implemented": p256WithHash(varsig.HashShake_256),
		"hash not linked":      p256WithHash(varsig.HashMd4),
		"hash unspecified":     p256WithHash(varsig.HashUnspecified),
		"unknown type":         customVarsig{p256WithHash(varsig.HashSha2_256)},
	} {
		t.Run(name, func(t *testing.T) {
			_, err := crypto.WithVarsig(vsig)
			require.ErrorIs(t, err, crypto.ErrUnsupportedVarsig)
		})
	}
}
