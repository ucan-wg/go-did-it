package ed25519

import (
	"bytes"
	"crypto/ed25519"
	"crypto/rand"
	"fmt"

	"github.com/ucan-wg/go-did-it/crypto"
)

const (
	// PublicKeyBytesSize is the size, in bytes, of public keys in raw bytes.
	PublicKeyBytesSize = ed25519.PublicKeySize
	// PrivateKeyBytesSize is the size, in bytes, of private keys in raw bytes.
	PrivateKeyBytesSize = ed25519.PrivateKeySize
	// SignatureBytesSize is the size, in bytes, of signatures in raw bytes.
	SignatureBytesSize = ed25519.SignatureSize

	MultibaseCode = uint64(0xed)
)

func GenerateKeyPair() (PublicKey, PrivateKey, error) {
	pub, priv, err := ed25519.GenerateKey(rand.Reader)
	if err != nil {
		return PublicKey{}, PrivateKey{}, err
	}
	return PublicKey{k: pub}, PrivateKey{k: priv}, nil
}

const (
	pemPubBlockType  = "PUBLIC KEY"
	pemPrivBlockType = "PRIVATE KEY"
)

// KeyType returns the crypto.KeyType describing Ed25519, to be added to a crypto.KeyPolicy.
func KeyType() crypto.KeyType {
	return crypto.KeyType{
		Name:         "Ed25519",
		Code:         MultibaseCode,
		DecodePublic: func(b []byte) (crypto.PublicKey, error) { return crypto.ToPub(PublicKeyFromBytes(b)) },
		Matches:      func(key crypto.PublicKey) bool { _, ok := key.(PublicKey); return ok },
		Wrap:         func(key any) (crypto.PublicKey, bool, error) { return crypto.ToWrap(WrapPublicKey(key)) },
		JwkKty:       "OKP",
		JwkCrv:       "Ed25519",
		DecodeJwkPublic: func(params map[string][]byte) (crypto.PublicKey, error) {
			return crypto.ToPub(PublicKeyFromBytes(params["x"]))
		},
		DecodeJwkPrivate: func(params map[string][]byte) (crypto.PrivateKey, error) {
			priv, err := PrivateKeyFromSeed(params["d"])
			if err != nil {
				return nil, err
			}
			// RFC 8037 requires "x", but tolerate its absence.
			if x, ok := params["x"]; ok && !bytes.Equal(x, priv.Public().(PublicKey).k) {
				return nil, fmt.Errorf("invalid ed25519 private key: public key mismatch")
			}
			return priv, nil
		},
	}
}
