# Candidate: HTTP PUT Partial Payload Overwrites Omitted Fields

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Implementing a `PUT` endpoint that accepts partial JSON bodies without resetting omitted fields—or a `PATCH` endpoint that overwrites the full record—causes silent data loss. Use `PUT` strictly for full-resource replacement and `PATCH` for partial updates.
Source Context: REST API resource update endpoint
Evidence: Clients sending only `{ "email": "..." }` to a `PUT` endpoint unexpectedly clear `name` or `phone` fields.
