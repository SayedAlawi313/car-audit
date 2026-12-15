# Candidate: Stripe Webhook Signature Verification Failure on Raw Stream Consumption

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Parsing incoming webhook request bodies via Express JSON middleware before signature verification alters raw payload bytes -> Consume raw request body buffer for HMAC SHA256 validation.
Source Context: Stripe payment webhook security and signature verification audit
Evidence: Webhook verification failure with `No signatures found matching the expected signature`.
