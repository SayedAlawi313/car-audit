# Candidate: CORS Does Not Replace CSRF Protection

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Do not rely on CORS alone to protect cookie-authenticated state changes; simple form-encoded cross-site requests can be sent without a preflight, so use CSRF tokens or appropriate SameSite cookies and validate request content types.
Source Context: Cookie-authenticated API accepting browser requests
Evidence: Browsers can submit simple `application/x-www-form-urlencoded` requests cross-origin without a CORS preflight.
