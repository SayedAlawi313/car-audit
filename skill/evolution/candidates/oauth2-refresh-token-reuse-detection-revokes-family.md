# Candidate: Refresh Token Rotation Without Reuse Family Revocation
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Rotating refresh tokens without detecting reuse of a previously rotated token leaves stolen token chains active; revoke the entire token family immediately if a used refresh token is replayed.
Source Context: OAuth 2.0 refresh token rotation service
Evidence: When an attacker replays a rotated refresh token, revoking the whole family terminates both attacker and compromised session.
