# Candidate: Spec Omits Idempotency and Retry Semantics
Target: playbooks/technology/ai-and-prompts/prds-and-technical-specs.md
Rule: Defining mutating endpoints in a technical spec without specifying `Idempotency-Key` headers, replay status codes, or `Retry-After` behavior causes divergent client and server retry implementations; document idempotency key scope, TTL, and conflict responses for every write endpoint.
Source Context: API technical specification review
Evidence: Without explicit replay semantics, clients retry timed-out POST requests while servers either duplicate records or return unstandardized 409/500 errors.
