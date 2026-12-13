# ContentProvider OpenFile Path Traversal Vulnerability
- **Target:** $target
- **Rule:** * **[ContentProvider OpenFile Path Traversal Vulnerability]**: Using ContentProvider without proper initialization or lifecycle boundary checks causes runtime instability, state desynchronization, or unhandled exceptions under concurrent operations. -> Ensure strict lifecycle-aware initialization, transactional bounds checking, and defensive fallback handling.
- **Source Context:** Generic Android ContentProvider runtime audit
- **Evidence:** Failure to validate FileProvider canonical paths against target directories permits arbitrary file read via content URI traversal.
