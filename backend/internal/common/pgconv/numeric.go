// Package pgconv provides small, testable conversion helpers between
// github.com/jackc/pgx/v5/pgtype scalars and plain Go types.
//
// The intent is to keep every pgtype-specific conversion in ONE place so the
// rest of the codebase (domain entities, DTOs) never imports pgtype directly.
// Mappers in the repository layer call into these helpers; everything above
// the repository boundary only ever sees plain Go (float64, int, string, ...).
package pgconv

import (
	"fmt"
	"strconv"

	"github.com/jackc/pgx/v5/pgtype"
)

// NumericToFloatPtr converts a pgtype.Numeric to *float64.
//
//   - nil is returned when the value is not present (NULL) or cannot be
//     represented as a float64 (NaN, +/-Inf, or a parse failure).
//   - A non-nil pointer is returned for any valid finite number, including 0.
//
// The pointer form matches nullable numeric columns: callers can assign it
// straight onto a *float64 field on a DTO/entity without a branch.
func NumericToFloatPtr(n pgtype.Numeric) *float64 {
	if !n.Valid {
		return nil
	}
	// Reject values that have no finite float64 representation. NaN/Inf would
	// otherwise leak through as *float64(math.NaN()/math.Inf(...)) which JSON
	// cannot serialize and which most business code can't reason about.
	if n.NaN || n.InfinityModifier != pgtype.Finite {
		return nil
	}
	f8, err := n.Float64Value()
	if err != nil || !f8.Valid {
		return nil
	}
	v := f8.Float64
	return &v
}

// NumericToFloat converts a pgtype.Numeric to a float64, returning 0 for NULL
// or unrepresentable values. Use NumericToFloatPtr when you must distinguish
// "missing" from "zero".
func NumericToFloat(n pgtype.Numeric) float64 {
	if p := NumericToFloatPtr(n); p != nil {
		return *p
	}
	return 0
}

// NumericFromFloatPtr converts a *float64 to a pgtype.Numeric.
//
//   - a nil pointer produces an invalid (SQL NULL) Numeric.
//   - a non-nil pointer is encoded through the decimal-string representation
//     (Numeric.Scan only accepts strings), which preserves precision better
//     than strconv.FormatFloat's default 'g' verb for typical DECIMAL columns.
//
// This is the helper to use when mapping an inbound DTO/req into a
// sqlc.CreateXxxParams struct whose numeric column is pgtype.Numeric.
func NumericFromFloatPtr(f *float64) pgtype.Numeric {
	if f == nil {
		return pgtype.Numeric{} // Valid == false → NULL
	}
	return NumericFromFloat(*f)
}

// NumericFromFloat converts a float64 to a pgtype.Numeric. See
// NumericFromFloatPtr for the precision rationale.
func NumericFromFloat(f float64) pgtype.Numeric {
	// -1 precision asks strconv to produce the shortest string that round-trips
	// back to the exact same float64. Combined with 'f' (no exponent), this
	// yields strings like "12.34" that pgtype.Numeric.Scan parses losslessly
	// into a big.Int + exponent pair — matching how a DECIMAL column stores it.
	s := strconv.FormatFloat(f, 'f', -1, 64)
	var n pgtype.Numeric
	if err := n.Scan(s); err != nil {
		// FormatFloat output is always parseable by Scan; this is defensive.
		// On failure we return an invalid Numeric rather than panicking so a
		// bad value degrades to NULL instead of crashing the request.
		return pgtype.Numeric{}
	}
	return n
}

// FloatPtrOrZero is a tiny ergonomic helper: it dereferences a *float64,
// returning 0 for nil. Useful when a caller already has a pointer but the
// target field is a plain float64.
func FloatPtrOrZero(f *float64) float64 {
	if f == nil {
		return 0
	}
	return *f
}

// FloatPtr returns a pointer to f. Mainly for constructing expected values in
// tests or building DTOs from non-pointer domain fields.
func FloatPtr(f float64) *float64 {
	return &f
}

// errWrap is kept private; NumericFromFloat returns an invalid Numeric on
// failure rather than an error, which keeps mapper call sites branch-free.
// If you later need strict failure surfacing, add a NumericFromFloatStrict
// variant that propagates the error.
var _ = fmt.Sprintf
