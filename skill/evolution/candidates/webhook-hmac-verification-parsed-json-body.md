# Candidate: Webhook HMAC Verification Fails on Parsed JSON Body

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Running JSON body-parser middleware before webhook HMAC signature verification alters whitespace or key order, causing valid signatures to fail. Capture and pass the raw unparsed request body bytes to the signature verifier.
Source Context: Payment or SaaS webhook endpoint verifying HMAC-SHA256 signatures
Evidence: Re-serializing `req.body` produces bytes that differ from the sender's signed payload, rejecting legitimate webhook deliveries with HTTP 400.
