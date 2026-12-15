# Candidate: Optimistic UI Update Without Error Rollback
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Applying optimistic UI updates without snapping back to the previous state when the mutation fails leaves the user believing an action succeeded; snapshot prior state and roll back with an error toast on rejection.
Source Context: Interactive like, toggle, or reorder mutation
Evidence: Failed network requests leave stale optimistic state until manual page refresh unless explicitly rolled back.
