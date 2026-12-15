# Candidate: IntersectionObserver Synchronous Callback Layout Thrashing

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Querying `getBoundingClientRect()` inside an `IntersectionObserver` callback triggers synchronous reflows on the main thread; cache dimensions or use `IntersectionObserverEntry.boundingClientRect`.
Source Context: Infinite scrolling image gallery triggering layout shifts.
Evidence: Profiled forced reflows causing main thread stutter on scroll events.