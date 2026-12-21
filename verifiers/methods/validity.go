package methods

import (
	"encoding/json/v2"
	"errors"
	"regexp"
	"time"
)

var (
	// ErrRevoked indicates that the method's revocation time has been reached.
	ErrRevoked = errors.New("verification method revoked")
	// ErrExpired indicates that the method's expiration time has been reached.
	ErrExpired = errors.New("verification method expired")
)

// ValidityChecker is implemented by the verification methods supporting revocation and expiration.
// Documents don't filter out revoked or expired methods, so each method must do this check itself on
// every use: at crypto.SigningOpts.TimeOrNow for signatures, and at the current time for key agreement.
type ValidityChecker interface {
	// CheckValidity returns an error if the method is revoked or expired at the given time.
	// A zero time means the current time.
	CheckValidity(at time.Time) error
}

// Validity holds a verification method's optional deadlines. Embed it in the
// struct used to encode or decode the method's JSON.
// See https://www.w3.org/TR/cid-1.0/#verification-methods.
type Validity struct {
	Revoked timestamp `json:"revoked,omitzero"`
	Expires timestamp `json:"expires,omitzero"`
}

// CheckValidity returns ErrRevoked or ErrExpired if the respective deadline is reached at
// the given time. A zero time means the current time.
func (v Validity) CheckValidity(at time.Time) error {
	if at.IsZero() {
		// Don't let an uninitialized time reactivate a method.
		at = time.Now()
	}
	if v.Revoked.at != nil && !at.Before(*v.Revoked.at) {
		return ErrRevoked
	}
	if v.Expires.at != nil && !at.Before(*v.Expires.at) {
		return ErrExpired
	}
	return nil
}

// A plain *time.Time field would silently accept null or a repeated deadline.
type timestamp struct{ at *time.Time }

// Use the RFC 3339 subset of https://www.w3.org/TR/xmlschema11-2/#dateTimeStamp.
// time.Parse alone accepts single-digit hours, comma fractions and invalid
// zone offsets. Leave calendar validation to time.Parse.
var timestampPattern = regexp.MustCompile(`^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(\.\d+)?(Z|[+-]((0\d|1[0-3]):[0-5]\d|14:00))$`)

func (ts *timestamp) UnmarshalJSON(data []byte) error {
	if ts.at != nil {
		return errors.New("duplicate verification method timestamp")
	}
	var s string
	if err := json.Unmarshal(data, &s); err != nil {
		return err
	}
	if !timestampPattern.MatchString(s) {
		return errors.New("invalid verification method timestamp")
	}
	at, err := time.Parse(time.RFC3339, s)
	if err != nil {
		return err
	}
	ts.at = &at
	return nil
}

func (ts timestamp) MarshalJSON() ([]byte, error) {
	return json.Marshal(ts.at)
}
