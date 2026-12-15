# Candidate: React dangerouslySetInnerHTML Without Sanitization Enables XSS

Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Passing user-supplied or CMS-sourced HTML into React's `dangerouslySetInnerHTML` without running a strict allowlist sanitizer (such as `DOMPurify.sanitize()`) executes embedded `<script>` or `onerror` payloads. Always sanitize untrusted HTML before rendering.
Source Context: React web app rendering rich-text or markdown-converted HTML
Evidence: Unsanitized `<img src=x onerror=...>` payloads execute in the user's browser session when rendered via `dangerouslySetInnerHTML`.
