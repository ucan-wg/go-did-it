package document

import (
	"bytes"
	"encoding/json/jsontext"
	"encoding/json/v2"
	"errors"
	"fmt"
	"io"
	"net/url"
	"strings"

	"github.com/ucan-wg/go-did-it"
	"github.com/ucan-wg/go-did-it/crypto"
	verifications "github.com/ucan-wg/go-did-it/verifiers/methods"
)

var _ did.Document = &Document{}

// Document is a did.Document decoded from an arbitrary Json Document.
// It does not know anything about the DID method used to produce that document.
type Document struct {
	context              []string
	id                   string
	alsoKnownAs          []*url.URL
	controllers          []string
	verificationMethods  map[string]did.VerificationMethod
	authentication       []did.VerificationMethodSignature
	assertion            []did.VerificationMethodSignature
	keyAgreement         []did.VerificationMethodKeyAgreement
	capabilityInvocation []did.VerificationMethodSignature
	capabilityDelegation []did.VerificationMethodSignature
	services             did.Services
}

type aux struct {
	Context              []string         `json:"@context"`
	Id                   string           `json:"id"`
	AlsoKnownAs          []string         `json:"alsoKnownAs,omitempty"`
	Controllers          jsontext.Value   `json:"controllers,omitempty"`
	VerificationMethods  []jsontext.Value `json:"verificationMethod,omitempty"`
	Authentication       []jsontext.Value `json:"authentication,omitempty"`
	Assertion            []jsontext.Value `json:"assertionMethod,omitempty"`
	KeyAgreement         []jsontext.Value `json:"keyAgreement,omitempty"`
	CapabilityInvocation []jsontext.Value `json:"capabilityInvocation,omitempty"`
	CapabilityDelegation []jsontext.Value `json:"capabilityDelegation,omitempty"`
	Services             did.Services     `json:"service,omitempty"`
}

// FromJsonReader decodes an arbitrary Json DID Document into a usable did.Document.
// Keys are decoded and accepted according to kp; if kp is nil, crypto.DefaultKeyPolicy is used.
//
// The reader is consumed until EOF and must hold exactly one document: trailing whitespace is accepted,
// any other trailing data is rejected. Consequently, this function blocks on a stream that stays open
// after the document.
func FromJsonReader(reader io.Reader, kp *crypto.KeyPolicy) (*Document, error) {
	// 1 MiB read limit to shut down abuse
	reader = io.LimitReader(reader, 1<<20)

	var aux aux
	err := json.UnmarshalRead(reader, &aux)
	if err != nil {
		return nil, err
	}
	return fromAux(&aux, kp)
}

// FromJsonBytes decodes an arbitrary Json DID Document into a usable did.Document.
// Keys are decoded and accepted according to kp; if kp is nil, crypto.DefaultKeyPolicy is used.
func FromJsonBytes(data []byte, kp *crypto.KeyPolicy) (*Document, error) {
	var aux aux
	err := json.Unmarshal(data, &aux)
	if err != nil {
		return nil, err
	}
	return fromAux(&aux, kp)
}

func fromAux(aux *aux, kp *crypto.KeyPolicy) (*Document, error) {
	var err error
	res := Document{
		context:  aux.Context,
		id:       aux.Id,
		services: aux.Services,
	}

	// id
	if !did.HasValidDIDSyntax(aux.Id) { // also enforce being required
		return nil, errors.New("id has invalid DID syntax")
	}

	// alsoKnownAs
	res.alsoKnownAs = make([]*url.URL, len(aux.AlsoKnownAs))
	for i, u := range aux.AlsoKnownAs {
		res.alsoKnownAs[i], err = url.Parse(u)
		if err != nil {
			return nil, fmt.Errorf("invalid alsoKnownAs: %w", err)
		}
	}

	// controller
	var s string
	var ss []string
	switch {
	case len(aux.Controllers) == 0:
		// nothing to do
	case json.Unmarshal(aux.Controllers, &s) == nil: // we have a single string
		if !did.HasValidDIDSyntax(s) {
			return nil, errors.New("controllers has invalid DID syntax")
		}
		res.controllers = []string{s}
	case json.Unmarshal(aux.Controllers, &ss) == nil: // we have an array of strings
		res.controllers = make([]string, len(ss))
		for i, s := range ss {
			if !did.HasValidDIDSyntax(s) {
				return nil, errors.New("one controllers has an invalid DID syntax")
			}
			res.controllers[i] = s
		}
	default:
		return nil, fmt.Errorf("invalid controllers")
	}

	decoder := methodDecoder{docId: aux.Id, kp: kp, definitions: map[string]did.VerificationMethod{}}

	// verificationMethods
	res.verificationMethods = map[string]did.VerificationMethod{}
	for _, m := range aux.VerificationMethods {
		vm, err := decoder.decode(m)
		if err != nil {
			return nil, fmt.Errorf("invalid verificationMethods: %w", err)
		}
		res.verificationMethods[vm.ID()] = vm
	}

	// authentication
	res.authentication, err = resolveVerificationMethods[did.VerificationMethodSignature](&res, aux.Authentication, decoder)
	if err != nil {
		return nil, fmt.Errorf("invalid authentication: %w", err)
	}

	// assertion
	res.assertion, err = resolveVerificationMethods[did.VerificationMethodSignature](&res, aux.Assertion, decoder)
	if err != nil {
		return nil, fmt.Errorf("invalid assertion: %w", err)
	}

	// keyAgreement
	res.keyAgreement, err = resolveVerificationMethods[did.VerificationMethodKeyAgreement](&res, aux.KeyAgreement, decoder)
	if err != nil {
		return nil, fmt.Errorf("invalid keyAgreement: %w", err)
	}

	// capabilityInvocation
	res.capabilityInvocation, err = resolveVerificationMethods[did.VerificationMethodSignature](&res, aux.CapabilityInvocation, decoder)
	if err != nil {
		return nil, fmt.Errorf("invalid capabilityInvocation: %w", err)
	}

	// capabilityDelegation
	res.capabilityDelegation, err = resolveVerificationMethods[did.VerificationMethodSignature](&res, aux.CapabilityDelegation, decoder)
	if err != nil {
		return nil, fmt.Errorf("invalid capabilityDelegation: %w", err)
	}

	return &res, nil
}

// methodDecoder decodes the verification methods of a document, and makes sure that an ID always designates
// the same method. Otherwise, which key is used would depend on how the method is looked up, and would change
// when a Document is encoded and decoded again.
type methodDecoder struct {
	docId       string
	kp          *crypto.KeyPolicy
	definitions map[string]did.VerificationMethod
}

// decode accepts a method defined multiple times (e.g. embedded in two relationships) only if all
// the definitions decode to the same method.
func (d methodDecoder) decode(data jsontext.Value) (did.VerificationMethod, error) {
	vm, err := verifications.UnmarshalJSON(data, d.kp)
	if err != nil {
		return nil, err
	}

	// Use the fragment for both spellings of a local ID, so a long document ID
	// isn't copied for every method. See https://www.w3.org/TR/did-1.1/#relative-did-urls.
	id := vm.ID()
	if fragment, ok := strings.CutPrefix(id, d.docId); ok && strings.HasPrefix(fragment, "#") {
		id = fragment
	}

	if previous, seen := d.definitions[id]; seen {
		previousFields, err := methodFields(previous)
		if err != nil {
			return nil, err
		}
		fields, err := methodFields(vm)
		if err != nil {
			return nil, err
		}
		if !bytes.Equal(previousFields, fields) {
			if strings.HasPrefix(id, "#") {
				id = d.docId + id
			}
			return nil, fmt.Errorf("conflicting definitions for the verification method %q", id)
		}
	}
	// Keep the latest definition so each occurrence is encoded at most twice.
	d.definitions[id] = vm
	return vm, nil
}

// methodFields returns the decoded method's fields in a stable order, excluding
// the ID since we already matched it against the other definition.
func methodFields(vm did.VerificationMethod) (jsontext.Value, error) {
	encoded, err := json.Marshal(vm, jsontext.ReorderRawObjects(true))
	if err != nil {
		return nil, err
	}
	var def struct {
		ID     string         `json:"id"`
		Fields jsontext.Value `json:",embed"`
	}
	if err := json.Unmarshal(encoded, &def); err != nil {
		return nil, err
	}
	return def.Fields, nil
}

func resolveVerificationMethods[T did.VerificationMethod](doc *Document, msgs []jsontext.Value, decoder methodDecoder) ([]T, error) {
	res := make([]T, len(msgs))
	for i, auth := range msgs {
		var s string
		if json.Unmarshal(auth, &s) == nil {
			// We have a string, we need to resolve it.
			// This can normally be an internal reference (with a fragment), but can also be a complete DID URL that
			// requires an external lookup. For simplicity, we don't support that (yet?).

			vm, ok := doc.verificationMethods[s]
			if !ok {
				return nil, fmt.Errorf("invalid verification method reference: %s", s)
			}
			cast, ok := vm.(T)
			if !ok {
				return nil, fmt.Errorf("resolved verification method doesn't match the expected capabilities: %T instead of %T", vm, new(T))
			}
			res[i] = cast
			continue
		}

		vm, err := decoder.decode(auth)
		if err == nil {
			// we have a complete verification method
			vms, ok := vm.(T)
			if !ok {
				return nil, fmt.Errorf("verification method doesn't match the expected capabilities: %T instead of %T", vm, new(T))
			}
			res[i] = vms
			continue
		}

		return nil, fmt.Errorf("invalid verification method value: %w", err)
	}
	return res, nil
}

func (d Document) MarshalJSON() ([]byte, error) {
	var err error

	data := aux{Context: d.context, Id: d.id, Services: d.services}

	// alsoKnownAs
	data.AlsoKnownAs = make([]string, len(d.alsoKnownAs))
	for i, u := range d.alsoKnownAs {
		data.AlsoKnownAs[i] = u.String()
	}

	// controllers
	switch {
	case len(d.controllers) == 1:
		data.Controllers, err = json.Marshal(d.controllers[0])
	case len(d.controllers) > 1:
		data.Controllers, err = json.Marshal(d.controllers)
	}
	if err != nil {
		return nil, err
	}

	// verificationMethods
	data.VerificationMethods = make([]jsontext.Value, len(d.verificationMethods))
	i := 0
	for _, method := range d.verificationMethods {
		data.VerificationMethods[i], err = json.Marshal(method)
		if err != nil {
			return nil, err
		}
		i++
	}

	// authentication
	data.Authentication, err = marshalMethods[did.VerificationMethodSignature](&d, d.authentication)
	if err != nil {
		return nil, err
	}

	// assertion
	data.Assertion, err = marshalMethods[did.VerificationMethodSignature](&d, d.assertion)
	if err != nil {
		return nil, err
	}

	// keyAgreement
	data.KeyAgreement, err = marshalMethods[did.VerificationMethodKeyAgreement](&d, d.keyAgreement)
	if err != nil {
		return nil, err
	}

	// capabilityInvocation
	data.CapabilityInvocation, err = marshalMethods[did.VerificationMethodSignature](&d, d.capabilityInvocation)
	if err != nil {
		return nil, err
	}

	// capabilityDelegation
	data.CapabilityDelegation, err = marshalMethods[did.VerificationMethodSignature](&d, d.capabilityDelegation)
	if err != nil {
		return nil, err
	}

	return json.Marshal(data)
}

func marshalMethods[T did.VerificationMethod](d *Document, methods []T) ([]jsontext.Value, error) {
	var err error
	res := make([]jsontext.Value, len(methods))
	for i, method := range methods {
		if _, ok := d.verificationMethods[method.ID()]; ok {
			res[i], err = json.Marshal(method.ID())
		} else {
			res[i], err = json.Marshal(method)
		}
		if err != nil {
			return nil, err
		}
	}
	return res, nil
}

func (d Document) Context() []string {
	return d.context
}

func (d Document) ID() string {
	return d.id
}

func (d Document) Controllers() []string {
	return d.controllers
}

func (d Document) AlsoKnownAs() []*url.URL {
	return d.alsoKnownAs
}

func (d Document) VerificationMethods() map[string]did.VerificationMethod {
	return d.verificationMethods
}

func (d Document) Authentication() []did.VerificationMethodSignature {
	return d.authentication
}

func (d Document) Assertion() []did.VerificationMethodSignature {
	return d.assertion
}

func (d Document) KeyAgreement() []did.VerificationMethodKeyAgreement {
	return d.keyAgreement
}

func (d Document) CapabilityInvocation() []did.VerificationMethodSignature {
	return d.capabilityInvocation
}

func (d Document) CapabilityDelegation() []did.VerificationMethodSignature {
	return d.capabilityDelegation
}

func (d Document) Services() did.Services {
	return d.services
}
