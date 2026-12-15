# Candidate: Web IntersectionObserver DOM Reference Teardown Leak
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Creating IntersectionObserver instances for infinite scroll lists without calling disconnect on component unmount leaks DOM nodes. Always invoke disconnect inside cleanup functions.
Source Context: Single-page application lazy-loaded list component
Evidence: Detached HTML elements remain pinned in browser memory after navigating away from lazy-loaded list view
