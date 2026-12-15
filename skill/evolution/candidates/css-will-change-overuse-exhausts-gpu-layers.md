# Candidate: Excessive CSS will-change Exhausts GPU Memory
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Applying `will-change: transform` globally or to hundreds of list items promotes every element to a separate GPU compositor layer and exhausts memory; apply `will-change` only during active animations and remove it afterward.
Source Context: Animated card grid and scroll container
Evidence: Layer explosion increases GPU memory usage and causes frame drops or tab crashes on mobile devices.
