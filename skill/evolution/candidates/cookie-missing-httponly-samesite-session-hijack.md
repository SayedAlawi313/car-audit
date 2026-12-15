# Candidate: Session Cookie Missing HttpOnly, Secure, and SameSite Flags

Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Issuing authentication session cookies without `HttpOnly`, `Secure`, and `SameSite=Lax` (or `Strict`) exposes session tokens to `document.cookie` XSS theft and cross-site CSRF requests. Set all three attributes on every session cookie.
Source Context: Web application session authentication middleware
Evidence: Any minor XSS allows JavaScript to read `document.cookie` and hijack user sessions when `HttpOnly` is omitted.
