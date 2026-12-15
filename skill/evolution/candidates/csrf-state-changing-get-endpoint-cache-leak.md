# Candidate: State-Changing GET Endpoint Vulnerable to CSRF and Link Prefetch

Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Implementing account-deletion, unsubscribe, or approval actions as `GET` endpoints allows browser link-prefetchers, `<img>` tags, and CSRF attacks to trigger state changes silently. Require `POST`/`DELETE` with CSRF tokens for all state-changing routes.
Source Context: Web application route design for user actions
Evidence: Email security scanners pre-fetching `GET /approve?id=...` links automatically execute the approval action.
