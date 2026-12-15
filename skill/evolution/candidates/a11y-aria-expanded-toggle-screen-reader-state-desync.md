# Candidate: A11y ARIA Expanded Toggle Screen Reader State Desync

Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: When building accessible disclosure components, toggling DOM visibility without updating aria-expanded attributes keeps screen readers out of sync with visual state; update aria-expanded attributes synchronously on click events.
Source Context: Accessible UI component library disclosure menu component
Evidence: Screen reader announced collapsible accordion menu as collapsed while content was visually expanded on screen.
