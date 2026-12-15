# Candidate: Sub-16px Input Font Triggers iOS Safari Auto-Zoom
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Styling mobile form `<input>` or `<select>` text below `16px` triggers automatic viewport zooming on iOS Safari and disorients users; set form control font size to at least `16px` on mobile viewports.
Source Context: Mobile web checkout and login forms
Evidence: iOS Safari zooms the viewport whenever a focused input has a computed `font-size` smaller than `16px`.
