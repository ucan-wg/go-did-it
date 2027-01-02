package didplc

import (
	"encoding/json/v2"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"strings"

	"github.com/ucan-wg/go-did-it"
	"github.com/ucan-wg/go-did-it/crypto"
	"github.com/ucan-wg/go-did-it/crypto/ed25519"
	"github.com/ucan-wg/go-did-it/crypto/p256"
	"github.com/ucan-wg/go-did-it/crypto/p384"
	"github.com/ucan-wg/go-did-it/crypto/p521"
	"github.com/ucan-wg/go-did-it/crypto/rsa"
	"github.com/ucan-wg/go-did-it/crypto/secp256k1"
	ed25519vm "github.com/ucan-wg/go-did-it/verifiers/methods/ed25519"
	"github.com/ucan-wg/go-did-it/verifiers/methods/jsonwebkey"
	"github.com/ucan-wg/go-did-it/verifiers/methods/multikey"
	p256vm "github.com/ucan-wg/go-did-it/verifiers/methods/p256"
	secp256k1vm "github.com/ucan-wg/go-did-it/verifiers/methods/secp256k1"
)

// Specification: https://web.plc.directory/spec/v0.1/did-plc

const DefaultRegistry = "https://plc.directory"

func init() {
	did.RegisterMethod("plc", Decode)
}

var _ did.DID = DidPlc{}

type DidPlc struct {
	msi string // method-specific identifier, i.e. "12345" in "did:plc:12345"
}

func Decode(identifier string) (did.DID, error) {
	const plcPrefix = "did:plc:"

	if !strings.HasPrefix(identifier, plcPrefix) {
		return nil, fmt.Errorf("%w: must start with 'did:plc'", did.ErrInvalidDid)
	}

	msi := identifier[len(plcPrefix):]

	if len(msi) != 24 {
		return nil, fmt.Errorf("%w: incorrect did:plc identifier length", did.ErrInvalidDid)
	}

	for _, char := range msi {
		switch {
		case char >= 'a' && char <= 'z':
		case char >= '2' && char <= '7':
		default:
			return nil, fmt.Errorf("%w: did:plc identifier contains invalid character", did.ErrInvalidDid)
		}
	}

	return DidPlc{msi: msi}, nil
}

func (d DidPlc) Method() string {
	return "plc"
}

func (d DidPlc) Document(opts ...did.ResolutionOption) (did.Document, error) {
	params := did.CollectResolutionOpts(opts)
	identifier := d.String()

	u, err := url.JoinPath(DefaultRegistry, identifier, "data")
	if err != nil {
		return nil, err
	}
	req, err := http.NewRequestWithContext(params.Context(), "GET", u, nil)
	if err != nil {
		return nil, err
	}
	req.Header.Set("Accept", "application/json")
	req.Header.Set("User-Agent", "go-did-it")

	res, err := params.HttpClient().Do(req)
	if err != nil {
		return nil, fmt.Errorf("%w: %w", did.ErrResolutionFailure, err)
	}
	defer res.Body.Close()

	if res.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("%w: HTTP %d", did.ErrResolutionFailure, res.StatusCode)
	}

	var aux struct {
		Did                 string            `json:"did"`
		VerificationMethods map[string]string `json:"verificationMethods"`
		// RotationKeys        []string          `json:"rotationKeys"`
		AlsoKnownAs []string `json:"alsoKnownAs"`
		Services    map[string]struct {
			Type     string `json:"type"`
			Endpoint string `json:"endpoint"`
		} `json:"services"`
	}

	// limit at 1MB to avoid abuse
	limiter := io.LimitReader(res.Body, 1<<20)
	err = json.UnmarshalRead(limiter, &aux)
	if err != nil {
		return nil, fmt.Errorf("%w: %w", did.ErrResolutionFailure, err)
	}

	if aux.Did != identifier {
		return nil, fmt.Errorf("%w: did:plc identifier mismatch", did.ErrResolutionFailure)
	}

	doc := &document{
		id:          aux.Did,
		alsoKnownAs: make([]*url.URL, len(aux.AlsoKnownAs)),
		methods:     make([]did.VerificationMethodSignature, 0, len(aux.VerificationMethods)),
		services:    make(did.Services, 0, len(aux.Services)),
	}

	for i, aka := range aux.AlsoKnownAs {
		doc.alsoKnownAs[i], err = url.Parse(aka)
		if err != nil {
			return nil, fmt.Errorf("%w: %w", did.ErrResolutionFailure, err)
		}
	}

	for vmName, data := range aux.VerificationMethods {
		// decode the did:key. It's a similar handling as in the did:key implementation, but:
		// - the VM identifier is different
		// - the verification relationships are decided below
		const keyPrefix = "did:key:"

		if !strings.HasPrefix(data, keyPrefix) {
			return nil, fmt.Errorf("%w: must start with 'did:key'", did.ErrInvalidDid)
		}
		msi := data[len(keyPrefix):]

		pub, err := params.KeyPolicy().PublicKeyFromMultibase(msi)
		if err != nil {
			// A declined algorithm is a policy decision of the caller, not a malformed identifier:
			// ErrInvalidDid means "does not conform to valid syntax", which this DID does. Report
			// the policy rejection as-is, and keep ErrInvalidDid for actually malformed key material.
			if errors.Is(err, crypto.ErrKeyNotAccepted) {
				return nil, err
			}
			return nil, fmt.Errorf("%w: %w", did.ErrInvalidDid, err)
		}

		vmId := fmt.Sprintf("%s#%s", doc.id, vmName)

		switch pub := pub.(type) {
		case ed25519.PublicKey:
			switch {
			case params.HasVerificationMethodHint(jsonwebkey.Type):
				doc.methods = append(doc.methods, jsonwebkey.NewJsonWebKey2020(vmId, pub, d))
			case params.HasVerificationMethodHint(multikey.Type):
				doc.methods = append(doc.methods, multikey.NewMultiKey(vmId, pub, d))
			default:
				if params.HasVerificationMethodHint(ed25519vm.Type2018) {
					doc.methods = append(doc.methods, ed25519vm.NewVerificationKey2018(vmId, pub, d))
				} else {
					doc.methods = append(doc.methods, ed25519vm.NewVerificationKey2020(vmId, pub, d))
				}
			}
		case *p256.PublicKey:
			switch {
			case params.HasVerificationMethodHint(jsonwebkey.Type):
				doc.methods = append(doc.methods, jsonwebkey.NewJsonWebKey2020(vmId, pub, d))
			case params.HasVerificationMethodHint(p256vm.Type2021):
				doc.methods = append(doc.methods, p256vm.NewKey2021(vmId, pub, d))
			default:
				doc.methods = append(doc.methods, multikey.NewMultiKey(vmId, pub, d))
			}

		case *secp256k1.PublicKey:
			switch {
			case params.HasVerificationMethodHint(jsonwebkey.Type):
				doc.methods = append(doc.methods, jsonwebkey.NewJsonWebKey2020(vmId, pub, d))
			case params.HasVerificationMethodHint(secp256k1vm.TypeVerification2019):
				doc.methods = append(doc.methods, secp256k1vm.NewVerificationKey2019(vmId, pub, d))
			default:
				doc.methods = append(doc.methods, multikey.NewMultiKey(vmId, pub, d))
			}

		case *p384.PublicKey, *p521.PublicKey, *rsa.PublicKey:
			switch {
			case params.HasVerificationMethodHint(jsonwebkey.Type):
				doc.methods = append(doc.methods, jsonwebkey.NewJsonWebKey2020(vmId, pub, d))
			default:
				doc.methods = append(doc.methods, multikey.NewMultiKey(vmId, pub, d))
			}

		default:
			return nil, fmt.Errorf("unsupported public key: %T", pub)
		}
	}

	// PLC publishes named keys without saying what they are for. We choose the verification relationships
	// from the names defined by atproto (https://atproto.com/specs/did#did-documents):
	// - "atproto" signs on behalf of the account. atproto only uses it for authentication and assertion.
	//   We also allow capability invocation and delegation, so that atproto accounts can issue capability
	//   tokens (e.g. UCAN). Note that this key is usually held by the account's hosting server (PDS).
	// - "atproto_kem" is for key agreement only, even though a P-256 key is able to sign.
	// - any other key has no relationship, as its purpose is unknown. It's still available by ID with
	//   VerificationMethods.
	// The algorithm is not considered: which ones to accept is up to the caller's crypto.KeyPolicy.
	for _, method := range doc.methods {
		switch method.ID() {
		case doc.id + "#atproto":
			doc.signing = append(doc.signing, method)
		case doc.id + "#atproto_kem":
			if m, ok := method.(did.VerificationMethodKeyAgreement); ok {
				doc.keyAgreement = append(doc.keyAgreement, m)
			}
		}
	}

	for id, service := range aux.Services {
		doc.services = append(doc.services, did.Service{
			Id:        "#" + id,
			Types:     []string{service.Type},
			Endpoints: []any{did.StrEndpoint(service.Endpoint)},
		})
	}

	return doc, nil
}

func (d DidPlc) String() string {
	return fmt.Sprintf("did:plc:%s", d.msi)
}

func (d DidPlc) ResolutionIsExpensive() bool {
	// requires an external HTTP request
	return true
}

func (d DidPlc) Equal(d2 did.DID) bool {
	if d2, ok := d2.(DidPlc); ok {
		return d.msi == d2.msi
	}
	if d2, ok := d2.(*DidPlc); ok {
		return d.msi == d2.msi
	}
	return false
}
