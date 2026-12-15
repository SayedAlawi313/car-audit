# Candidate: Missing Route Prefetching Causes Navigation Stalls
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Fetching route chunks and data only after click introduces 200-500ms navigation stalls on multi-page apps; prefetch high-probability next-route chunks on link hover or viewport intersection.
Source Context: Client-side routed web application
Evidence: Hovering over a link typically precedes a click by 150-300ms, providing enough lead time to warm the route chunk.
