# Candidate: Use ETag and If-Match to Prevent Lost Updates

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Require clients to send the version's `ETag` in `If-Match` for concurrent `PUT` or `PATCH` updates, and reject stale writes with `412 Precondition Failed` instead of silently overwriting newer data.
Source Context: API supporting concurrent resource updates
Evidence: Two clients can read the same version and otherwise overwrite one another's changes in sequence.
