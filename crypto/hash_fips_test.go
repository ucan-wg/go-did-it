//go:build !purego

package crypto_test

import (
	// Linked so that TestDigestFIPSOnly sees MD5 and SHA-1 refused at runtime, rather than missing.
	_ "crypto/md5"
	_ "crypto/sha1"
	"os"
	"os/exec"
	"testing"

	"github.com/stretchr/testify/require"

	"github.com/ucan-wg/go-did-it/crypto"
)

// TestDigestFIPSOnly checks that a hash linked into the binary but refused at runtime in FIPS 140-only mode
// gives an error rather than a panic. That mode can only be set when the program starts, so the test runs
// itself again in a child process.
func TestDigestFIPSOnly(t *testing.T) {
	if os.Getenv("GO_DID_IT_FIPS_ONLY_CHILD") == "" {
		cmd := exec.Command(os.Args[0], "-test.run=^TestDigestFIPSOnly$", "-test.v")
		cmd.Env = append(os.Environ(), "GO_DID_IT_FIPS_ONLY_CHILD=1", "GODEBUG=fips140=only")
		out, err := cmd.CombinedOutput()
		require.NoError(t, err, string(out))
		require.Contains(t, string(out), "--- PASS: TestDigestFIPSOnly")
		return
	}

	for _, h := range []crypto.Hash{crypto.MD5, crypto.SHA1} {
		require.True(t, h.Available(), h.String())
		_, err := h.Digest([]byte("message"))
		require.Error(t, err, h.String())
	}
	_, err := crypto.SHA256.Digest([]byte("message"))
	require.NoError(t, err)
}
