# Candidate: Guard Local Storage Access in Restricted Browsers

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Guard both access to `localStorage` and its read/write calls because restricted webviews and exhausted quotas can throw synchronously; fall back to in-memory state when persistence is unavailable.
Source Context: Client-side state persistence in an embedded webview
Evidence: Sandboxed frames can throw `SecurityError`, and full storage can throw `QuotaExceededError`.
