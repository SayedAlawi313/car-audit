# Candidate: Check Revoked JWTs Before Expiration

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: If logout or administrative revocation must take effect before JWT expiry, check a bounded deny-list keyed by token ID and retain entries only until token expiration; purely stateless validation otherwise preserves access.
Source Context: Session service supporting immediate account logout
Evidence: A valid, unexpired token remains accepted after logout unless the verifier checks revocation state.
