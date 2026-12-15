# Candidate: Web Form Double Submit Button Race Condition
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Submitting web payment forms without immediate client-side submit button disabling allows rapid double-click submissions. Disable submit button on initial click and generate idempotent submission tokens.
Source Context: E-commerce checkout payment form
Evidence: User double-clicking payment button triggers twin payment API POST requests resulting in double card charge
