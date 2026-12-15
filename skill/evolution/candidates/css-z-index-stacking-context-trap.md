# Candidate: CSS z-index Fails Across Isolated Stacking Contexts

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Setting `transform`, `opacity` < 1, or `filter` on a parent element creates a new CSS stacking context, trapping child `z-index: 9999` modals or tooltips behind sibling containers. Render overlays in a top-level portal outside transformed ancestors.
Source Context: Web UI rendering dropdowns or modals inside animated card containers
Evidence: A tooltip with `z-index: 9999` inside a `transform: translateZ(0)` card still renders underneath the next sibling card.
