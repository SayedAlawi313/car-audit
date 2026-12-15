# Candidate: Non-Passive Wheel or Touch Listeners Cause Scroll Jank
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Attaching `touchstart` or `wheel` listeners without `{ passive: true }` forces the browser to wait for JavaScript before scrolling, causing scroll jank; pass `{ passive: true }` whenever `preventDefault()` is not called.
Source Context: Custom scroll tracking or sticky header
Evidence: Main-thread blocking during non-passive touch listeners delays compositor thread scroll commits.
