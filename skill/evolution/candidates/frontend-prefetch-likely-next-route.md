# Candidate: Prefetch Likely Next Routes

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: For high-probability navigation targets, prefetch route code or data on link hover or viewport proximity rather than waiting until click, while respecting bandwidth and device constraints.
Source Context: Multi-page web application with code-split routes
Evidence: Fetching route assets only after navigation begins adds their network and loading time to the transition.
