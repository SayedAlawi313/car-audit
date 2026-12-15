# Candidate: Webhook Raw Body HMAC Signature Verification
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Parsing and re-serializing JSON before verifying an HMAC webhook signature alters whitespace or key order and breaks verification; compute the HMAC digest against the raw unparsed request body bytes.
Source Context: Payment and SaaS webhook ingestion endpoint
Evidence: Express or Fastify JSON body parsers normalize payloads before middleware sees them, causing valid signatures to fail.
