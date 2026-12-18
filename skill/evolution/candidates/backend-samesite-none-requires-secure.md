# Candidate: SameSite=None Cookies Require Secure

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Set the `Secure` attribute whenever a cookie uses `SameSite=None` and serve it over HTTPS; modern browsers reject `SameSite=None` cookies without `Secure`.
Source Context: Cross-site authentication cookie configuration
Evidence: Chromium and Firefox reject `Set-Cookie` headers that specify `SameSite=None` without `Secure`.
