# Candidate: Explicitly Mark Non-Submit Buttons in Forms

Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Set `type="button"` on non-submit controls inside forms; HTML defaults buttons to submit, so an implicit Enter submission can trigger a secondary action.
Source Context: Web form with secondary navigation or coupon controls
Evidence: A `<button>` without a `type` attribute defaults to submit and may become the form's implicit submit control.
