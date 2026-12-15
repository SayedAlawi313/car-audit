# Candidate: Session Fixation Without Post-Login ID Regeneration
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Reusing a pre-authentication session cookie after login allows session fixation attacks; always regenerate the session identifier and invalidate the prior token upon sign-in or privilege elevation.
Source Context: Server-side cookie session middleware
Evidence: If an attacker plants a known session ID before login, failing to rotate it on authentication grants them the authenticated session.
