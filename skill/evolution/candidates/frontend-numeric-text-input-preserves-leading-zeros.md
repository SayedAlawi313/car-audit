# Candidate: Numeric Identifiers Need Text Inputs

Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Use `type="text"` with `inputMode="numeric"` for ZIP codes, OTPs, and card numbers; `type="number"` treats them as quantities, can strip leading zeros, and exposes unwanted increment controls.
Source Context: Web form collecting numeric identifiers
Evidence: Numeric values such as postal codes and one-time codes may begin with zero and are not quantities.
