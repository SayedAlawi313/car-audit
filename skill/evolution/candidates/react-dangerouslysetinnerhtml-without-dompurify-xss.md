# Candidate: Unsanitized dangerouslySetInnerHTML Enables Stored XSS
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Passing user-controlled or CMS HTML strings directly into `dangerouslySetInnerHTML` or `v-html` enables stored XSS; sanitize untrusted HTML with DOMPurify using a strict tag allowlist before rendering.
Source Context: Rich-text comment or CMS preview component
Evidence: Raw HTML injection executes embedded `<img onerror=...>` or `<script>` payloads in the user's origin.
