package jsonwebkey

import (
	"encoding/json/jsontext"
	"encoding/json/v2"
	"errors"
	"fmt"
	"time"

	"github.com/ucan-wg/go-did-it"
	"github.com/ucan-wg/go-did-it/crypto"
	"github.com/ucan-wg/go-did-it/crypto/jwk"
	methods "github.com/ucan-wg/go-did-it/verifiers/methods"
)

// Specification:
// - https://www.w3.org/TR/vc-jws-2020/
// - https://w3c-ccg.github.io/lds-jws2020/

const (
	JsonLdContext = "https://w3id.org/security/suites/jws-2020/v1"
	Type          = "JsonWebKey2020"
)

func init() {
	methods.Register(Type, func(data []byte, kp *crypto.KeyPolicy) (did.VerificationMethod, error) {
		return NewJsonWebKey2020FromJSON(data, kp)
	})
}

var _ did.VerificationMethodSignature = &JsonWebKey2020{}
var _ did.VerificationMethodKeyAgreement = &JsonWebKey2020{}

type JsonWebKey2020 struct {
	id         string
	pubkey     crypto.PublicKey
	controller string
	validity   methods.Validity
}

func NewJsonWebKey2020(id string, pubkey crypto.PublicKey, controller did.DID) *JsonWebKey2020 {
	return &JsonWebKey2020{
		id:         id,
		pubkey:     pubkey,
		controller: controller.String(),
	}
}

// NewJsonWebKey2020FromJSON decodes a JsonWebKey2020 verification method from JSON, using kp to decode
// and accept the publicKeyJwk field. If kp is nil, crypto.DefaultKeyPolicy is used.
func NewJsonWebKey2020FromJSON(data []byte, kp *crypto.KeyPolicy) (*JsonWebKey2020, error) {
	aux := struct {
		methods.Validity
		ID           string         `json:"id"`
		Type         string         `json:"type"`
		Controller   string         `json:"controller"`
		PublicKeyJWK jsontext.Value `json:"publicKeyJwk"`
	}{}
	if err := json.Unmarshal(data, &aux); err != nil {
		return nil, err
	}
	if aux.Type != Type {
		return nil, errors.New("invalid type")
	}
	if len(aux.ID) == 0 {
		return nil, errors.New("invalid id")
	}
	if !did.HasValidDIDSyntax(aux.Controller) {
		return nil, errors.New("invalid controller")
	}
	if len(aux.PublicKeyJWK) == 0 {
		return nil, errors.New("missing publicKeyJwk")
	}
	pj, err := jwk.PublicFromJSON(aux.PublicKeyJWK, kp)
	if err != nil {
		return nil, fmt.Errorf("invalid publicKeyJwk: %w", err)
	}
	return &JsonWebKey2020{id: aux.ID, pubkey: pj.Pubkey, controller: aux.Controller, validity: aux.Validity}, nil
}

func (j JsonWebKey2020) MarshalJSON() ([]byte, error) {
	return json.Marshal(struct {
		methods.Validity
		ID           string        `json:"id"`
		Type         string        `json:"type"`
		Controller   string        `json:"controller"`
		PublicKeyJWK jwk.PublicJwk `json:"publicKeyJwk"`
	}{
		Validity:     j.validity,
		ID:           j.ID(),
		Type:         j.Type(),
		Controller:   j.Controller(),
		PublicKeyJWK: jwk.PublicJwk{Pubkey: j.pubkey},
	})
}

// UnmarshalJSON always fails: decoding needs a crypto.KeyPolicy. See methods.ErrDirectUnmarshal.
func (j JsonWebKey2020) UnmarshalJSON([]byte) error {
	return fmt.Errorf("%w: use jsonwebkey.NewJsonWebKey2020FromJSON", methods.ErrDirectUnmarshal)
}

func (j JsonWebKey2020) ID() string {
	return j.id
}

func (j JsonWebKey2020) Type() string {
	return Type
}

func (j JsonWebKey2020) Controller() string {
	return j.controller
}

func (j JsonWebKey2020) JsonLdContext() string {
	return JsonLdContext
}

// CheckValidity implements methods.ValidityChecker.
func (j JsonWebKey2020) CheckValidity(at time.Time) error {
	return j.validity.CheckValidity(at)
}

func (j JsonWebKey2020) VerifyBytes(data []byte, sig []byte, opts ...crypto.SigningOption) (bool, error) {
	if err := j.CheckValidity(crypto.CollectSigningOptions(opts).TimeOrNow()); err != nil {
		return false, err
	}
	if pub, ok := j.pubkey.(crypto.PublicKeySigningBytes); ok {
		return pub.VerifyBytes(data, sig, opts...), nil
	}
	return false, errors.New("not a signing public key")
}

func (j JsonWebKey2020) VerifyASN1(data []byte, sig []byte, opts ...crypto.SigningOption) (bool, error) {
	if err := j.CheckValidity(crypto.CollectSigningOptions(opts).TimeOrNow()); err != nil {
		return false, err
	}
	if pub, ok := j.pubkey.(crypto.PublicKeySigningASN1); ok {
		return pub.VerifyASN1(data, sig, opts...), nil
	}
	return false, errors.New("not a signing public key")
}

func (j JsonWebKey2020) PrivateKeyIsCompatible(local crypto.PrivateKeyKeyExchange) bool {
	return j.CheckValidity(time.Now()) == nil && local.PublicKeyIsCompatible(j.pubkey)
}

func (j JsonWebKey2020) KeyExchange(local crypto.PrivateKeyKeyExchange) ([]byte, error) {
	if err := j.CheckValidity(time.Now()); err != nil {
		return nil, err
	}
	return local.KeyExchange(j.pubkey)
}
