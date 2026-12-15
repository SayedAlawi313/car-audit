# Candidate: Web Modal Focus Trap Keyboard Navigation Lock
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Implementing custom modal dialogs without keyboard focus trap logic allows Tab navigation to escape into background DOM. Wrap modal dialogs in focus trap containers to constrain keyboard focus.
Source Context: Web accessibility design system dialog component
Evidence: Screen reader keyboard focus drifts to hidden background links when tabbing through active modal dialog controls
