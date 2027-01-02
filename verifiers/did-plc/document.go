package didplc

import (
	"encoding/json/v2"
	"net/url"

	"github.com/ucan-wg/go-did-it"
)

var _ did.Document = &document{}

type document struct {
	id          string
	alsoKnownAs []*url.URL
	methods     []did.VerificationMethodSignature
	services    did.Services

	// signing is used for all the relationships except key agreement
	signing      []did.VerificationMethodSignature
	keyAgreement []did.VerificationMethodKeyAgreement
}

// MarshalJSON matches the document served by the PLC directory. It has no verification relationships,
// as those are our interpretation, see DidPlc.Document. They are lost when parsing the JSON back.
func (d document) MarshalJSON() ([]byte, error) {
	akas := make([]string, len(d.alsoKnownAs))
	for i, aka := range d.alsoKnownAs {
		akas[i] = aka.String()
	}

	return json.Marshal(struct {
		Context            []string                          `json:"@context"`
		ID                 string                            `json:"id"`
		AlsoKnownAs        []string                          `json:"alsoKnownAs,omitempty"`
		Controller         string                            `json:"controller,omitempty"`
		VerificationMethod []did.VerificationMethodSignature `json:"verificationMethod,omitempty"`
		Services           did.Services                      `json:"service,omitempty"`
	}{
		Context:            d.Context(),
		ID:                 d.id,
		AlsoKnownAs:        akas,
		VerificationMethod: d.methods,
		Services:           d.services,
	})
}

func (d document) Context() []string {
	res := make([]string, 0, 1+len(d.methods))
	res = append(res, did.JsonLdContext)
loop:
	for _, method := range d.methods {
		for _, item := range res {
			if method.JsonLdContext() == item {
				continue loop
			}
		}
		res = append(res, method.JsonLdContext())
	}
	return res
}

func (d document) ID() string {
	return d.id
}

func (d document) Controllers() []string {
	return nil
}

func (d document) AlsoKnownAs() []*url.URL {
	return d.alsoKnownAs
}

func (d document) VerificationMethods() map[string]did.VerificationMethod {
	res := make(map[string]did.VerificationMethod)
	for _, method := range d.methods {
		res[method.ID()] = method
	}
	return res
}

func (d document) Authentication() []did.VerificationMethodSignature {
	return d.signing
}

func (d document) Assertion() []did.VerificationMethodSignature {
	return d.signing
}

func (d document) KeyAgreement() []did.VerificationMethodKeyAgreement {
	return d.keyAgreement
}

func (d document) CapabilityInvocation() []did.VerificationMethodSignature {
	return d.signing
}

func (d document) CapabilityDelegation() []did.VerificationMethodSignature {
	return d.signing
}

func (d document) Services() did.Services {
	return d.services
}
