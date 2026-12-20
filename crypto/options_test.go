package crypto_test

import (
	"testing"
	"testing/synctest"
	"time"

	"github.com/stretchr/testify/require"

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
