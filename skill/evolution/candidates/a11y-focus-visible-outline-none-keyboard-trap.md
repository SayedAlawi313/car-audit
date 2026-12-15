# Candidate: Removing Focus Outline Without Focus-Visible Replacement
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Removing browser focus rings with `outline: none` without a high-contrast `:focus-visible` replacement makes keyboard navigation invisible; preserve `:focus-visible` outlines with at least 3:1 contrast.
Source Context: Web component library and CSS reset
Evidence: WCAG 2.4.7 requires a visible keyboard focus indicator on all interactive controls.
