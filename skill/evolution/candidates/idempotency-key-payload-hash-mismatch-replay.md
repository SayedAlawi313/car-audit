# Candidate: Idempotency-Key Payload Hash Mismatch Replay
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Reusing an `Idempotency-Key` across requests with different payloads silently returns the cached response for the wrong operation; store a hash of the request body and return `422` or `409` if the payload differs.
Source Context: Payment and mutation API idempotency layer
Evidence: Client retry bugs that reuse UUIDs across distinct amounts or targets cause silent wrong-amount responses without payload validation.
