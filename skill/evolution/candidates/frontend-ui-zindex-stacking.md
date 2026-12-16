# Candidate: Z-Index Stacking Context Leak
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Create an explicit stacking context on parent containers to prevent nested elements from overlaying global modals.
Source Context: Dropdown menu component
Evidence: A dropdown menu rendered on top of the site-wide cookie banner.
