# Candidate: Binary Floating-Point Arithmetic Causes Checkout Penny Drift

Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Calculating cart subtotals, discounts, or taxes with IEEE-754 binary floats (`0.1 + 0.2`) introduces rounding drift that mismatches payment-gateway integer-cent totals. Perform all monetary math in integer minor units (cents) or a decimal library.
Source Context: E-commerce checkout UI computing order totals before payment submission
Evidence: Frontend float totals occasionally differ by 1 cent from backend integer-cent calculations, causing payment-intent amount validation failures.
