# Candidate: Concurrent PUT/PATCH Lost Update Without ETag If-Match
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Allowing concurrent `PUT` or `PATCH` updates without optimistic concurrency control lets the second writer silently overwrite the first's changes; require an `ETag` and `If-Match` header and return `412 Precondition Failed` on mismatch.
Source Context: Collaborative resource editing REST API
Evidence: Two clients reading version 1 and writing sequentially without `If-Match` cause silent lost-update bugs.
