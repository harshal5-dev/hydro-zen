package pgconv

import (
	"math"
	"testing"

	"github.com/jackc/pgx/v5/pgtype"
)

func TestNumericToFloatPtr(t *testing.T) {
	cases := []struct {
		name string
		in   pgtype.Numeric
		want *float64 // nil means expect nil
	}{
		{"invalid/null", pgtype.Numeric{}, nil},
		{"zero", mustScan("0"), p(0)},
		{"positive integer", mustScan("100"), p(100)},
		{"two decimals", mustScan("12.34"), p(12.34)},
		{"many decimals", mustScan("0.123456789"), p(0.123456789)},
		{"large decimal", mustScan("1234567.89"), p(1234567.89)},
		{"NaN", nanNumeric(), nil},
		{"+Inf", infNumeric(+1), nil},
		{"-Inf", infNumeric(-1), nil},
	}
	for _, c := range cases {
		t.Run(c.name, func(t *testing.T) {
			got := NumericToFloatPtr(c.in)
			if c.want == nil {
				if got != nil {
					t.Fatalf("expected nil, got %v", *got)
				}
				return
			}
			if got == nil {
				t.Fatalf("expected %v, got nil", *c.want)
			}
			if !almostEqual(*got, *c.want, 1e-9) {
				t.Fatalf("expected %v, got %v", *c.want, *got)
			}
		})
	}
}

func TestNumericToFloat_NullReturnsZero(t *testing.T) {
	if got := NumericToFloat(pgtype.Numeric{}); got != 0 {
		t.Fatalf("expected 0 for NULL, got %v", got)
	}
}

func TestNumericFromFloatPtr_NilProducesInvalid(t *testing.T) {
	n := NumericFromFloatPtr(nil)
	if n.Valid {
		t.Fatalf("expected invalid Numeric for nil input, got valid")
	}
}

func TestNumericFromFloat_RoundTrip(t *testing.T) {
	values := []float64{0, 1, 12.34, 0.001, 9999.99, -3.5}
	for _, v := range values {
		n := NumericFromFloat(v)
		if !n.Valid {
			t.Fatalf("NumericFromFloat(%v): expected valid Numeric", v)
		}
		got := NumericToFloat(n)
		if !almostEqual(got, v, 1e-9) {
			t.Fatalf("round-trip failed: in=%v out=%v", v, got)
		}
	}
}

func TestNumericFromFloatPtr_RoundTrip(t *testing.T) {
	v := 42.5
	n := NumericFromFloatPtr(&v)
	if !n.Valid {
		t.Fatalf("expected valid Numeric")
	}
	got := NumericToFloatPtr(n)
	if got == nil || !almostEqual(*got, v, 1e-9) {
		t.Fatalf("round-trip failed: in=%v got=%v", v, got)
	}
}

// helpers ---------------------------------------------------------------------

func p(f float64) *float64 { return &f }

func mustScan(s string) pgtype.Numeric {
	var n pgtype.Numeric
	if err := n.Scan(s); err != nil {
		panic(err)
	}
	return n
}

func nanNumeric() pgtype.Numeric {
	n := mustScan("0")
	n.NaN = true
	return n
}

func infNumeric(sign int) pgtype.Numeric {
	n := mustScan("0")
	if sign >= 0 {
		n.InfinityModifier = pgtype.Infinity
	} else {
		n.InfinityModifier = pgtype.NegativeInfinity
	}
	return n
}

func almostEqual(a, b, eps float64) bool {
	return math.Abs(a-b) <= eps
}
