# Candidate: Strict Expiry Date Format Rejects Valid Card Inputs
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Rejecting `MM/YY` expiry inputs when users type a single-digit month (`4/28`) or paste `04 / 2028` causes unnecessary checkout friction; normalize whitespace, 4-digit years, and single-digit months before validation.
Source Context: Credit card checkout payment form
Evidence: Rigid regexes fail on pasted autofill strings containing spaces or 4-digit years.
