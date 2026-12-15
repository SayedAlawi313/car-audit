# Candidate: Dynamic Toast Alerts Without ARIA Live Region
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Rendering dynamic toast notifications or async status banners without `aria-live="polite"` or `role="status"` leaves screen-reader users unaware of action outcomes; mount a persistent live region container in the app shell.
Source Context: Web application notification system
Evidence: Dynamically inserted DOM nodes are not announced by assistive technologies unless inside an active live region.
