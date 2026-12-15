# Candidate: Hover-Only Tooltip Unreachable by Keyboard Users
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Triggering tooltips exclusively on `onMouseEnter` leaves keyboard-only and touch users unable to read them; trigger tooltips on both `:hover` and `:focus-visible` and dismiss on `Escape`.
Source Context: Design system info-icon tooltip
Evidence: WCAG 1.4.13 Content on Hover or Focus requires keyboard focusability and Escape dismissibility.
