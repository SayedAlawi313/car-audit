# Candidate: Inline SVG Upload Enables Stored XSS
Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Serving user-uploaded `.svg` files inline on the main origin allows embedded `<script>` or `onload` handlers to execute XSS in the user's session; sanitize SVGs, serve from a separate sandboxed domain, or force `Content-Disposition: attachment`.
Source Context: User avatar and asset upload service
Evidence: Browsers execute JavaScript inside SVG documents when rendered directly on an authenticated origin.
