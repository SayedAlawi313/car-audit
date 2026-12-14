# Candidate: OAuth 2.0 Callback Missing State Parameter Validation

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Omitting or skipping validation of the OAuth 2.0 `state` parameter on the authorization callback enables CSRF login-binding attacks. Generate a per-session cryptographic `state` token and verify exact equality on callback.
Source Context: Web application integrating third-party OAuth 2.0 or OIDC login
Evidence: Without `state` verification, an attacker can trick a victim's browser into completing an OAuth callback bound to the attacker's account.
