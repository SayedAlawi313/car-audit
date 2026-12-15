# Candidate: CORS Alone Does Not Block Simple Form POST CSRF
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Relying solely on CORS without CSRF protection leaves cookie-authenticated endpoints vulnerable to simple `application/x-www-form-urlencoded` form POSTs that skip preflight; enforce `SameSite=Lax` or CSRF tokens and validate `Content-Type`.
Source Context: Cookie-authenticated backend mutation API
Evidence: Browsers send simple cross-origin form POSTs without an `OPTIONS` preflight, executing state changes before CORS blocks reading the response.
