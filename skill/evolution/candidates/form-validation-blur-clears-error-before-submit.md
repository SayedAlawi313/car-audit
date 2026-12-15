# Candidate: OnBlur Validation Layout Shift Moves Submit Button
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Injecting inline validation error text on `onBlur` shifts the submit button downward right as the user clicks it, causing missed clicks; reserve fixed height for error slots or validate on submit.
Source Context: Vertical signup and checkout form
Evidence: Clicking submit from a focused input triggers `blur` before `click`, shifting the button out from under the pointer.
