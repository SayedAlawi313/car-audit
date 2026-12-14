# Candidate: CSP script-src 'unsafe-inline' Nullifies XSS Protection

Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Adding `'unsafe-inline'` or `*` to a Content-Security-Policy `script-src` directive allows any injected inline `<script>` or event handler to execute, defeating CSP's primary XSS mitigation. Use per-request cryptographic nonces (`'nonce-...'`) or script hashes.
Source Context: Web application HTTP security headers configuration
Evidence: Automated security scanners flag `unsafe-inline` because injected inline scripts run without restriction.
