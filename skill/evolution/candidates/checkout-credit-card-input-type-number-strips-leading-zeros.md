# Candidate: Numeric Input type="number" Strips Leading Zeros
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Using `<input type="number">` for ZIP codes, OTPs, or credit card numbers strips leading zeros and allows accidental scroll-wheel changes; use `type="text"` with `inputMode="numeric"` and `pattern="[0-9]*"`.
Source Context: Postal code and OTP verification input
Evidence: Number inputs treat `02138` as `2138` and increment or decrement values on mouse-wheel scroll.
