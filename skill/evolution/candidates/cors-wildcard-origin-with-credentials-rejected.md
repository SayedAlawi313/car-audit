# Candidate: CORS Wildcard Origin Rejected With Credentials True

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Sending `Access-Control-Allow-Origin: *` together with `Access-Control-Allow-Credentials: true` violates the Fetch specification and is rejected by browsers. Echo a validated `Origin` from an explicit allowlist and include `Vary: Origin`.
Source Context: Cross-origin SPA sending cookies or Authorization headers to an API
Evidence: Browsers block credentialed `fetch()` responses when `Access-Control-Allow-Origin` is `*`, even if preflight succeeds.
