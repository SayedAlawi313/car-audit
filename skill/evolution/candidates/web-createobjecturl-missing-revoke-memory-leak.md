# Candidate: URL.createObjectURL() Without revokeObjectURL() Memory Leak

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Calling `URL.createObjectURL(blob)` in a SPA without calling `URL.revokeObjectURL(url)` pins the entire `Blob` or `File` in browser memory until the document unloads. Revoke the URL in the component cleanup or immediately after load/download completes.
Source Context: Frontend file preview and client-side export workflow
Evidence: Repeatedly generating object URLs for image previews or CSV exports without `URL.revokeObjectURL()` causes unbounded browser heap growth across route transitions.
