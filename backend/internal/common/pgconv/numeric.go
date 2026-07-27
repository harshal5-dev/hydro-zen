package pgconv

import (
	"fmt"
	"strconv"

	"github.com/jackc/pgx/v5/pgtype"
)

func NumericToFloatPtr(n pgtype.Numeric) *float64 {
	if !n.Valid {
		return nil
	}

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

func NumericToFloat(n pgtype.Numeric) float64 {
	if p := NumericToFloatPtr(n); p != nil {
		return *p
	}
	return 0
}

func NumericFromFloatPtr(f *float64) pgtype.Numeric {
	if f == nil {
		return pgtype.Numeric{} // Valid == false → NULL
	}
	return NumericFromFloat(*f)
}

func NumericFromFloat(f float64) pgtype.Numeric {
	s := strconv.FormatFloat(f, 'f', -1, 64)
	var n pgtype.Numeric
	if err := n.Scan(s); err != nil {
		return pgtype.Numeric{}
	}
	return n
}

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

var _ = fmt.Sprintf
