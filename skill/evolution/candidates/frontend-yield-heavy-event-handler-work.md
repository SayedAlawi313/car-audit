# Candidate: Heavy Event-Handler Work Delays Interaction Paint

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Keep expensive filtering or parsing out of synchronous input and click handlers; yield long tasks or move work off the main thread so the browser can paint feedback promptly.
Source Context: Interactive web application with client-side filtering
Evidence: A long task blocks the main thread and delays the next interaction paint.
