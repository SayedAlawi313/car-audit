# Candidate: Uncleaned IntersectionObserver Leaks Detached DOM Nodes
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Creating an `IntersectionObserver` or `ResizeObserver` inside a component effect without calling `observer.disconnect()` on unmount leaks detached DOM nodes; always disconnect observers in the effect cleanup function.
Source Context: Infinite scroll or responsive chart container
Evidence: Long-lived observers retain references to unmounted elements across route transitions.
