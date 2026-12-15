# Candidate: Clickable Div Excludes Keyboard and Screen Readers
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Attaching `onClick` to a `<div>` or `<span>` without `role="button"`, `tabIndex={0}`, and `Enter`/`Space` key handlers excludes keyboard and screen-reader users; use a native `<button type="button">` element instead.
Source Context: Interactive card or custom action trigger
Evidence: Non-semantic clickable containers are skipped by `Tab` navigation and announced without an interactive role.
