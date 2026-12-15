# Candidate: API ETag Generated Without Honoring If-None-Match 304

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Computing and returning an `ETag` header without checking the client's `If-None-Match` header still serializes and sends the full `200 OK` payload, wasting bandwidth. Compare `If-None-Match` against the current `ETag` and return `304 Not Modified` with an empty body on match.
Source Context: REST API caching layer for read-heavy endpoints
Evidence: Clients send `If-None-Match` on every poll, yet the server continues returning full JSON payloads with `200 OK`.
