# Candidate: Normalize Card Expiry Input Before Validation

Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Normalize card-expiry input before validation to accept common forms such as a single-digit month or a pasted four-digit year with spaces; rejecting these formats creates avoidable checkout friction.
Source Context: Payment-card expiry field in checkout
Evidence: Users commonly type or paste expiry values in formats such as `4/28` or `04 / 2028`.
