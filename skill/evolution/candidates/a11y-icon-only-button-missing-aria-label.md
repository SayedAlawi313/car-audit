# Candidate: Icon-Only Button Missing Accessible Name
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Rendering an icon-only `<button>` (such as a close `X` or trash icon) without an `aria-label` or `sr-only` text causes screen readers to announce "button" with no purpose; always provide an accessible name.
Source Context: Toolbar and modal header controls
Evidence: WCAG 4.1.2 Name, Role, Value requires every interactive control to expose a programmatic label.
