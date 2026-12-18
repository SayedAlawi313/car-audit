# Candidate: Verify Webhook Signatures Against the Raw Body

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Compute webhook HMAC signatures over the original request-body bytes before JSON parsing; parsing and re-serializing can change whitespace or key order and invalidate an otherwise correct signature.
Source Context: Payment or SaaS webhook ingestion endpoint
Evidence: Signature schemes cover the exact transmitted bytes, so normalized JSON may not match the provider's signed payload.
