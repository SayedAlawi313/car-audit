# Candidate: Partitioned Iframe Storage
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Do not rely on cross-origin iframes sharing `localStorage` or cookies with their top-level site; modern browsers partition storage to prevent cross-site tracking.
Source Context: Third-party authentication widget
Evidence: Users had to log in repeatedly on every single page because Safari partitioned the widget's cookies, isolating them per top-level domain.
