# Candidate: OAuth Authorization Server Allows PKCE Downgrade Attack

Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Making PKCE `code_challenge` optional on an OAuth 2.0 public-client flow allows an attacker to intercept the authorization `code` and exchange it without a `code_verifier`. Require `S256` PKCE for all public clients and reject `plain` or missing challenges.
Source Context: OAuth 2.0 / OIDC authorization server for mobile or SPA clients
Evidence: Authorizing requests that omit `code_challenge` bypasses PKCE protection on intercepted authorization codes.
