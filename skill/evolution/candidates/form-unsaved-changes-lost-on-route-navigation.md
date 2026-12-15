# Candidate: Dirty Form Silently Discards Unsaved Edits on Navigation
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Allowing users to navigate away or close the tab while a multi-field form is dirty silently discards their work; warn on `beforeunload` and router transitions when `isDirty` is true.
Source Context: Multi-field settings or profile editor
Evidence: Accidental back-button presses or link clicks erase minutes of form entry without confirmation.
