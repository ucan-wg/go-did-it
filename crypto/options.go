package crypto

import (
	"errors"
	"fmt"
	"time"

	"github.com/ucan-wg/go-varsig"
)

// ErrUnsupportedVarsig reports a varsig that is well-formed, but that we can't sign or verify with, for
// example because its hash is unknown or not linked into the binary.
var ErrUnsupportedVarsig = errors.New("unsupported varsig")

// SigningOpts contains the resulting signature configuration.
type SigningOpts struct {
	hash            Hash
	payloadEncoding varsig.PayloadEncoding
	ecdsaLowS       bool
	time            time.Time

	// if WithVarsig is used
	algo   varsig.Algorithm
	curve  uint64
	keyLen uint64
}

// CollectSigningOptions collects the signing options into a SigningOpts.
func CollectSigningOptions(opts []SigningOption) SigningOpts {
	res := SigningOpts{}
	for _, opt := range opts {
		opt(&res)
	}
	return res
}

// HashOrDefault returns the hash algorithm to be used for signatures, or the default if not specified.
func (opts SigningOpts) HashOrDefault(_default Hash) Hash {
	if opts.hash == 0 {
		return _default
	}
	return opts.hash
}

// PayloadEncoding returns the encoding used on the message before signing it.
func (opts SigningOpts) PayloadEncoding() varsig.PayloadEncoding {
	if opts.payloadEncoding == 0 {
		return varsig.PayloadEncodingVerbatim
	}
	return opts.payloadEncoding
}

// VarsigMatch returns true if the given varsig parameters match the signing options.
func (opts SigningOpts) VarsigMatch(algo varsig.Algorithm, curve uint64, keyLength uint64) bool {
	// This is relatively ugly, but we get cyclic import otherwise
	switch opts.algo {
	case 0:
		// not varsig to compare
		return true
	case varsig.AlgorithmECDSA:
		return algo == varsig.AlgorithmECDSA && opts.curve == curve
	case varsig.AlgorithmEdDSA:
		return algo == varsig.AlgorithmEdDSA && opts.curve == curve
	case varsig.AlgorithmRSA:
		return algo == varsig.AlgorithmRSA && opts.keyLen == keyLength
	default:
		panic("unreachable")
	}
}

// EcdsaLowS returns true if the ECDSA low-S signature enforcement was requested.
func (opts SigningOpts) EcdsaLowS() bool { return opts.ecdsaLowS }

// TimeOrNow returns the time at which a verification method must be valid, or the current time if not specified.
func (opts SigningOpts) TimeOrNow() time.Time {
	if opts.time.IsZero() {
		return time.Now()
	}
	return opts.time
}

type SigningOption func(opts *SigningOpts)

// WithSigningHash specify the hash algorithm to be used for signatures
func WithSigningHash(hash Hash) SigningOption {
	return func(opts *SigningOpts) {
		opts.hash = hash
	}
}

// WithSigningPreHashed specify that the signing message was pre-hashed.
// When using this option, the caller is responsible for providing a pre-computed digest
// suitable for the key type.
// This is the same as WithSigningHash(PREHASHED).
func WithSigningPreHashed() SigningOption {
	return func(opts *SigningOpts) {
		opts.hash = PREHASHED
	}
}

// WithEcdsaLowSSig requests that the produced ECDSA signature be normalised to low-S
// canonical form (s ≤ N/2).
// secp256k1 always produces low-S signatures.
func WithEcdsaLowSSig() SigningOption {
	return func(opts *SigningOpts) {
		opts.ecdsaLowS = true
	}
}

// WithPayloadEncoding specify the encoding that was used on the message before signing it.
// This will be included in the resulting varsig.
func WithPayloadEncoding(encoding varsig.PayloadEncoding) SigningOption {
	return func(opts *SigningOpts) {
		opts.payloadEncoding = encoding
	}
}

// WithTime specify the time at which a verification method must be neither revoked nor expired,
// instead of the current time. A zero time means the current time.
//
// The time must come from a trusted source, never from the signer (e.g. a date in the signed
// message): otherwise, the holder of a compromised key can backdate a signature to before the
// revocation. See https://www.w3.org/TR/cid-1.0/#revocation-semantics.
//
// This only applies when verifying with a verification method of a DID document. Signing, or
// verifying directly with a PublicKey, ignores it as keys have no deadline by themselves.
func WithTime(t time.Time) SigningOption {
	return func(opts *SigningOpts) {
		opts.time = t
	}
}

// WithVarsig configure the signing or verification parameters from a varsig.
// If you use WithVarsig, you should NOT use other options, except WithTime.
// It returns ErrUnsupportedVarsig if the varsig can't be used to sign or verify.
func WithVarsig(vsig varsig.Varsig) (SigningOption, error) {
	hash := FromVarsigHash(vsig.Hash())
	if !hash.Available() {
		return nil, fmt.Errorf("%w: hash %s is unknown or not linked into the binary", ErrUnsupportedVarsig, vsig.Hash())
	}

	var curve, keyLen uint64
	switch vsig := vsig.(type) {
	case varsig.EdDSAVarsig:
		curve = uint64(vsig.Curve())
	case varsig.ECDSAVarsig:
		curve = uint64(vsig.Curve())
	case varsig.RSAVarsig:
		keyLen = vsig.KeyLength()
	default:
		return nil, fmt.Errorf("%w: unknown type %T", ErrUnsupportedVarsig, vsig)
	}

	return func(opts *SigningOpts) {
		opts.payloadEncoding = vsig.PayloadEncoding()
		opts.hash = hash
		opts.algo = vsig.Algorithm()
		opts.curve = curve
		opts.keyLen = keyLen
	}, nil
}
