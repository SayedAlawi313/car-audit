# Candidate: Session Cookie SameSite Lax Cross Site POST Drop

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: When configuring session authentication cookies, setting SameSite=Lax causes browsers to omit session cookies on top-level cross-site POST form submissions; use SameSite=Strict with CSRF tokens or handle top-level OAuth redirects explicitly.
Source Context: Web application session authentication and cookie security manager
Evidence: User session was dropped on third-party OAuth POST callback due to SameSite=Lax browser cookie suppression.
