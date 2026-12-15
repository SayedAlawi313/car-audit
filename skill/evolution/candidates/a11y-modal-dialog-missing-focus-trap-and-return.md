# Candidate: Custom Modal Missing Focus Trap and Return
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Opening a custom modal without trapping `Tab` focus inside it or returning focus to the trigger element on `Escape` leaves keyboard users lost behind the backdrop; use native `<dialog>` or trap focus and restore the opener on close.
Source Context: Design system modal and drawer component
Evidence: Without focus restoration, closing a dialog resets focus to `document.body`, forcing keyboard users to tab from the top.
