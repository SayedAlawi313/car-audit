# Candidate: OAuth 2.0 Public Client Missing S256 PKCE
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Omitting PKCE (`code_challenge` and `code_verifier`) on public OAuth 2.0 clients leaves authorization codes vulnerable to interception; enforce `S256` PKCE on all native, SPA, and CLI authorization flows.
Source Context: OAuth 2.0 authorization code flow
Evidence: RFC 9700 mandates PKCE with `S256` for public clients to prevent authorization code injection and interception.
