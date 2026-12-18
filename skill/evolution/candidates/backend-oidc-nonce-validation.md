# Candidate: Bind and Validate OIDC Nonces

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Bind a cryptographically random `nonce` to each OpenID Connect login request and verify it against the returned ID token to prevent replay; validate `state` separately for login CSRF.
Source Context: OpenID Connect authorization-code login
Evidence: Reusing an ID token without checking its request-bound nonce can replay a prior authentication response.
