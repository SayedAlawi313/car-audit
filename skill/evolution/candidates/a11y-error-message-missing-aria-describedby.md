# Candidate: Form Error Message Missing aria-describedby Link
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Rendering an inline validation error below an `<input>` without linking it via `aria-describedby` and `aria-invalid="true"` leaves screen-reader users unaware of why the field failed; bind `aria-describedby` to the error element ID.
Source Context: Accessible form validation feedback
Evidence: Screen readers only announce adjacent error text on focus when programmatically associated via `aria-describedby`.
