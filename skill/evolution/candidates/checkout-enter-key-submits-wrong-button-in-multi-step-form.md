# Candidate: Missing type="button" Hijacks Form Enter Submission
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Omitting `type="button"` on secondary buttons (like Back or Apply Coupon) inside a `<form>` causes pressing `Enter` to trigger the first button instead of the primary submit action; explicitly set `type="button"` on all non-submit buttons.
Source Context: Multi-step checkout form
Evidence: HTML `<button>` defaults to `type="submit"`, so the first button in DOM order captures implicit form submission.
