# Candidate: Silently Disabled Submit Button Hides Validation Errors
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Disabling a form submit button silently until all fields are valid leaves users guessing which field is incomplete; keep submit enabled and focus the first invalid field with clear inline errors on click.
Source Context: Multi-field registration or checkout form
Evidence: Disabled buttons cannot receive keyboard focus and give zero feedback on which hidden or scrolled field failed.
