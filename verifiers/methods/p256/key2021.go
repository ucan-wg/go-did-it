package p256vm

import (
	"encoding/json/v2"
	"errors"
	"fmt"
	"time"

	"github.com/mr-tron/base58"

	"github.com/ucan-wg/go-did-it"
	"github.com/ucan-wg/go-did-it/crypto"
	"github.com/ucan-wg/go-did-it/crypto/p256"
	methods "github.com/ucan-wg/go-did-it/verifiers/methods"
)

// Specification: missing

const (
	JsonLdContext2021 = "https://w3id.org/security/suites/multikey-2021/v1"
	Type2021          = "P256Key2021"
)

func init() {
	methods.Register(Type2021, func(data []byte, kp *crypto.KeyPolicy) (did.VerificationMethod, error) {
		return NewKey2021FromJSON(data, kp)
	})
}

var _ did.VerificationMethodSignature = &Key2021{}
var _ did.VerificationMethodKeyAgreement = &Key2021{}

type Key2021 struct {
	id         string
	pubkey     *p256.PublicKey
	controller string
	validity   methods.Validity
}

func NewKey2021(id string, pubkey *p256.PublicKey, controller did.DID) *Key2021 {
	return &Key2021{
		id:         id,
		pubkey:     pubkey,
		controller: controller.String(),
	}
}

// NewKey2021FromJSON decodes a P256Key2021 verification method from JSON, using kp to decode and
// accept the publicKeyBase58 field. If kp is nil, crypto.DefaultKeyPolicy is used.
func NewKey2021FromJSON(data []byte, kp *crypto.KeyPolicy) (*Key2021, error) {
	if kp == nil {
		kp = crypto.DefaultKeyPolicy
	}
	aux := struct {
		methods.Validity
		ID              string `json:"id"`
		Type            string `json:"type"`
		Controller      string `json:"controller"`
		PublicKeyBase58 string `json:"publicKeyBase58"`
	}{}
	if err := json.Unmarshal(data, &aux); err != nil {
		return nil, err
	}
	if aux.Type != Type2021 {
		return nil, errors.New("invalid type")
	}
	if len(aux.ID) == 0 {
		return nil, errors.New("invalid id")
	}
	if !did.HasValidDIDSyntax(aux.Controller) {
		return nil, errors.New("invalid controller")
	}
	pubBytes, err := base58.Decode(aux.PublicKeyBase58)
	if err != nil {
		return nil, fmt.Errorf("invalid publicKeyBase58: %w", err)
	}
	pub, err := kp.PublicKeyFromBytes(p256.MultibaseCode, pubBytes)
	if err != nil {
		return nil, fmt.Errorf("invalid publicKeyBase58: %w", err)
	}
	pubkey, ok := pub.(*p256.PublicKey)
	if !ok {
		return nil, errors.New("publicKeyBase58 is not a P-256 key")
	}
	return &Key2021{id: aux.ID, pubkey: pubkey, controller: aux.Controller, validity: aux.Validity}, nil
}

func (m Key2021) MarshalJSON() ([]byte, error) {
	return json.Marshal(struct {
		methods.Validity
		ID              string `json:"id"`
		Type            string `json:"type"`
		Controller      string `json:"controller"`
		PublicKeyBase58 string `json:"publicKeyBase58"`
	}{
		Validity:        m.validity,
		ID:              m.ID(),
		Type:            m.Type(),
		Controller:      m.Controller(),
		PublicKeyBase58: base58.Encode(m.pubkey.ToBytes()),
	})
}

// UnmarshalJSON always fails: decoding needs a crypto.KeyPolicy. See methods.ErrDirectUnmarshal.
func (m Key2021) UnmarshalJSON([]byte) error {
	return fmt.Errorf("%w: use p256vm.NewKey2021FromJSON", methods.ErrDirectUnmarshal)
}

func (m Key2021) ID() string {
	return m.id
}

func (m Key2021) Type() string {
	return Type2021
}

func (m Key2021) Controller() string {
	return m.controller
}

func (m Key2021) JsonLdContext() string {
	return JsonLdContext2021
}

// CheckValidity implements methods.ValidityChecker.
func (m Key2021) CheckValidity(at time.Time) error {
	return m.validity.CheckValidity(at)
}

func (m Key2021) VerifyBytes(data []byte, sig []byte, opts ...crypto.SigningOption) (bool, error) {
	if err := m.CheckValidity(crypto.CollectSigningOptions(opts).TimeOrNow()); err != nil {
		return false, err
	}
	return m.pubkey.VerifyBytes(data, sig, opts...), nil
}

func (m Key2021) VerifyASN1(data []byte, sig []byte, opts ...crypto.SigningOption) (bool, error) {
	if err := m.CheckValidity(crypto.CollectSigningOptions(opts).TimeOrNow()); err != nil {
		return false, err
	}
	return m.pubkey.VerifyASN1(data, sig, opts...), nil
}

func (m Key2021) PrivateKeyIsCompatible(local crypto.PrivateKeyKeyExchange) bool {
	return m.CheckValidity(time.Now()) == nil && local.PublicKeyIsCompatible(m.pubkey)
}

func (m Key2021) KeyExchange(local crypto.PrivateKeyKeyExchange) ([]byte, error) {
	if err := m.CheckValidity(time.Now()); err != nil {
		return nil, err
	}
	return local.KeyExchange(m.pubkey)
}
