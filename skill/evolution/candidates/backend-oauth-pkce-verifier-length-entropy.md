# Candidate: OAuth PKCE Code Verifier Minimum Length Validation Bypass
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Validating OAuth 2.0 PKCE code verifier strings without checking 43-character minimum length reduces code challenge entropy. Reject PKCE code verifiers shorter than 43 unreserved URL characters.
Source Context: OAuth 2.0 authorization server token endpoint
Evidence: Authorization server accepts low-entropy code verifier string enabling authorization code interception attacks
