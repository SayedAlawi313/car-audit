# Candidate: JWT Authentication Algorithm None Signature Bypass
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Validating JWT tokens without enforcing explicit signature verification algorithms allows attackers to bypass authentication using algorithm none header values. Restrict allowed JWT verification algorithms to HMAC-SHA256 or RS256.
Source Context: API gateway JWT token validator middleware
Evidence: API accepts unverified JWT token payloads when header alg is set to none or lower-case none
