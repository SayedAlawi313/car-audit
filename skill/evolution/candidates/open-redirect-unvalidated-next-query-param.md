# Candidate: Unvalidated Login Redirect Parameter Enables Phishing Open Redirect

Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Redirecting users after login to an unvalidated `?next=` or `?redirect_uri=` query parameter allows attackers to craft trusted-domain phishing links (`https://app.example.com/login?next=https://evil.example`). Validate that redirect targets are relative paths or match an exact allowlist of origins.
Source Context: Web application login and OAuth callback handler
Evidence: Attackers abuse trusted-domain login links to bounce victims to credential-harvesting pages.
