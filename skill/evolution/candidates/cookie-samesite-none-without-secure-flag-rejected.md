# Candidate: SameSite=None Cookie Without Secure Flag Rejected
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Setting `SameSite=None` on session cookies without the `Secure` attribute causes modern browsers to silently reject the cookie; always pair `SameSite=None` with `Secure` over HTTPS.
Source Context: Cross-origin authentication cookie configuration
Evidence: Chromium and Firefox ignore `Set-Cookie` headers with `SameSite=None` unless `Secure` is also present.
