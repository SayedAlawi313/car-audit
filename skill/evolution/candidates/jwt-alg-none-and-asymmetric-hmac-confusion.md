# Candidate: JWT Algorithm Pinning Prevents Key Confusion
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Accepting JWTs without pinning the expected `algorithms` list allows `alg: none` bypasses or RS256-to-HS256 key confusion attacks; explicitly whitelist a single expected algorithm in `jwt.verify()`.
Source Context: Stateless API bearer token authentication
Evidence: Unpinned JWT verifiers can treat an RSA public key as an HMAC symmetric secret if the token header specifies `HS256`.
