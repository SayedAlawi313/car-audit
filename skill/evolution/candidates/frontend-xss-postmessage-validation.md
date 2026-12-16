# Candidate: Unvalidated postMessage Origin
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Strictly validate the `event.origin` property inside `window.addEventListener("message")` before processing payloads from iframes or popups.
Source Context: Cross-origin iframe communication
Evidence: An attacker embedded the application in a malicious iframe and sent a forged postMessage that granted them admin privileges.
