package ed25519vm

import (
	"encoding/json/v2"
	"errors"
	"fmt"
	"time"

	"github.com/ucan-wg/go-did-it"
	"github.com/ucan-wg/go-did-it/crypto"
	"github.com/ucan-wg/go-did-it/crypto/ed25519"
	methods "github.com/ucan-wg/go-did-it/verifiers/methods"
)

// Specification: https://w3c.github.io/cg-reports/credentials/CG-FINAL-di-eddsa-2020-20220724/

const (
	JsonLdContext2020 = "https://w3id.org/security/suites/ed25519-2020/v1"
	Type2020          = "Ed25519VerificationKey2020"
)

func init() {
	methods.Register(Type2020, func(data []byte, kp *crypto.KeyPolicy) (did.VerificationMethod, error) {
		return NewVerificationKey2020FromJSON(data, kp)
	})
}

var _ did.VerificationMethodSignature = &VerificationKey2020{}

type VerificationKey2020 struct {
	id         string
	pubkey     ed25519.PublicKey
	controller string
	validity   methods.Validity
}

func NewVerificationKey2020(id string, pubkey ed25519.PublicKey, controller did.DID) *VerificationKey2020 {
	return &VerificationKey2020{
		id:         id,
		pubkey:     pubkey,
		controller: controller.String(),
	}
}

// NewVerificationKey2020FromJSON decodes an Ed25519VerificationKey2020 verification method from
// JSON, using kp to decode and accept the publicKeyMultibase field. If kp is nil,
// crypto.DefaultKeyPolicy is used.
func NewVerificationKey2020FromJSON(data []byte, kp *crypto.KeyPolicy) (*VerificationKey2020, error) {
	if kp == nil {
		kp = crypto.DefaultKeyPolicy
	}
	aux := struct {
		methods.Validity
		ID                 string `json:"id"`
		Type               string `json:"type"`
		Controller         string `json:"controller"`
		PublicKeyMultibase string `json:"publicKeyMultibase"`
	}{}
	if err := json.Unmarshal(data, &aux); err != nil {
		return nil, err
	}
	if aux.Type != Type2020 {
		return nil, errors.New("invalid type")
	}
	if len(aux.ID) == 0 {
		return nil, errors.New("invalid id")
	}
	if !did.HasValidDIDSyntax(aux.Controller) {
		return nil, errors.New("invalid controller")
	}
	pub, err := kp.PublicKeyFromMultibase(aux.PublicKeyMultibase)
	if err != nil {
		return nil, fmt.Errorf("invalid publicKeyMultibase: %w", err)
	}
	pubkey, ok := pub.(ed25519.PublicKey)
	if !ok {
		return nil, errors.New("publicKeyMultibase is not an Ed25519 key")
	}
	return &VerificationKey2020{id: aux.ID, pubkey: pubkey, controller: aux.Controller, validity: aux.Validity}, nil
}

func (v VerificationKey2020) MarshalJSON() ([]byte, error) {
	return json.Marshal(struct {
		methods.Validity
		ID                 string `json:"id"`
		Type               string `json:"type"`
		Controller         string `json:"controller"`
		PublicKeyMultibase string `json:"publicKeyMultibase"`
	}{
		Validity:           v.validity,
		ID:                 v.ID(),
		Type:               v.Type(),
		Controller:         v.Controller(),
		PublicKeyMultibase: v.pubkey.ToPublicKeyMultibase(),
	})
}

// UnmarshalJSON always fails: decoding needs a crypto.KeyPolicy. See methods.ErrDirectUnmarshal.
func (v VerificationKey2020) UnmarshalJSON([]byte) error {
	return fmt.Errorf("%w: use ed25519vm.NewVerificationKey2020FromJSON", methods.ErrDirectUnmarshal)
}

func (v VerificationKey2020) ID() string {
	return v.id
}

func (v VerificationKey2020) Type() string {
	return Type2020
}

func (v VerificationKey2020) Controller() string {
	return v.controller
}

func (v VerificationKey2020) JsonLdContext() string {
	return JsonLdContext2020
}

// CheckValidity implements methods.ValidityChecker.
func (v VerificationKey2020) CheckValidity(at time.Time) error {
	return v.validity.CheckValidity(at)
}

func (v VerificationKey2020) VerifyBytes(data []byte, sig []byte, opts ...crypto.SigningOption) (bool, error) {
	if err := v.CheckValidity(crypto.CollectSigningOptions(opts).TimeOrNow()); err != nil {
		return false, err
	}
	return v.pubkey.VerifyBytes(data, sig, opts...), nil
}

func (v VerificationKey2020) VerifyASN1(data []byte, sig []byte, opts ...crypto.SigningOption) (bool, error) {
	if err := v.CheckValidity(crypto.CollectSigningOptions(opts).TimeOrNow()); err != nil {
		return false, err
	}
	return v.pubkey.VerifyASN1(data, sig, opts...), nil
}
