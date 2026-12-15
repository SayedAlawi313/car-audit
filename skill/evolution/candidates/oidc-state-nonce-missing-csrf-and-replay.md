# Candidate: OIDC Login Missing State and Nonce Validation
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Omitting `state` and `nonce` validation in OpenID Connect login flows exposes users to Login CSRF and ID token replay attacks; generate cryptographically random `state` and `nonce` values bound to the session and verify both on callback.
Source Context: OpenID Connect SSO authentication callback
Evidence: Without `state` binding, an attacker can force a victim's browser to log into the attacker's account.
