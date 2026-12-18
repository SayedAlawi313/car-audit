# Candidate: Excessive will-change Promotion Exhausts GPU Memory

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Apply `will-change` only to elements about to animate and remove it afterward; promoting hundreds of static elements creates excessive compositor layers and consumes GPU memory.
Source Context: CSS animation and rendering performance
Evidence: Creating compositor layers for many list items can exhaust GPU memory, especially on mobile devices.
