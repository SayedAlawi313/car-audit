# Candidate: Restore State After Failed Optimistic Mutations

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Keep the pre-mutation value when applying an optimistic update and restore it if the request fails; otherwise the UI can continue showing a change the server rejected.
Source Context: Like button updating before the API response
Evidence: A failed mutation leaves the optimistic value visible unless the client explicitly rolls it back.
