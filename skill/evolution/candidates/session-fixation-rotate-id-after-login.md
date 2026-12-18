# Candidate: Rotate Session Identifiers After Authentication

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Regenerate the session identifier after successful authentication or privilege elevation and invalidate the prior identifier so a known pre-authentication session cannot become an authenticated session.
Source Context: Server-side cookie session middleware
Evidence: If an application preserves a session identifier an attacker already knows, the attacker may reuse it after the victim authenticates.
