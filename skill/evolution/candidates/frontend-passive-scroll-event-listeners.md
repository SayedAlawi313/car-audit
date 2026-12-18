# Candidate: Use Passive Scroll Listeners When Cancellation Is Unneeded

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Mark `touchstart` and `wheel` listeners `{ passive: true }` when they do not call `preventDefault()` so the browser need not wait for JavaScript before scrolling.
Source Context: Web page touch and wheel event handling
Evidence: A non-passive listener can delay scrolling while the browser waits to learn whether the event will be canceled.
