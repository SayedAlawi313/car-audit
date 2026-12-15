# Candidate: CORS Wildcard Origin With Credentials Misconfiguration
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Reflecting untrusted request Origin headers into Access-Control-Allow-Origin with Access-Control-Allow-Credentials true exposes user sessions to cross-site data theft. Validate Origin headers against a strict domain whitelist.
Source Context: Cross-origin REST API gateway
Evidence: Malicious site reads sensitive API responses using credentials when server reflects Origin header blindly
