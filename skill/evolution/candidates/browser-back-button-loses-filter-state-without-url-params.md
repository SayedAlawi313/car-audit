# Candidate: Ephemeral Component State Loses Filters on Back
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Storing search queries, pagination, and active filters only in component state resets the view when users click the browser Back button or share links; sync filter and page state to URL search parameters.
Source Context: Catalog search and filtered table view
Evidence: Navigating to a detail page and pressing Back unmounts the list and discards in-memory filter state.
