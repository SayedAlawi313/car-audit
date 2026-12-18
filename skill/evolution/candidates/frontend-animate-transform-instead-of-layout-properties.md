# Candidate: Animate Transform Instead of Layout Properties

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Animate compositor-friendly `transform` and `opacity` where possible instead of `top`, `left`, `width`, or `height`, which can trigger layout work on every frame.
Source Context: CSS animation in an interactive web interface
Evidence: Animating layout-affecting properties can require repeated main-thread layout recalculation during the animation.
