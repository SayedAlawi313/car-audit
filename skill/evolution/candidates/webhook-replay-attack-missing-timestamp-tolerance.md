# Candidate: Webhook Signature Verification Without Timestamp Tolerance
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Verifying a webhook HMAC signature without checking the signed timestamp header allows attackers to replay captured valid requests indefinitely; reject payloads whose signed timestamp is older than 5 minutes.
Source Context: Third-party webhook receiver endpoint
Evidence: A valid HMAC signature remains mathematically valid forever unless bound to a fresh timestamp window.
