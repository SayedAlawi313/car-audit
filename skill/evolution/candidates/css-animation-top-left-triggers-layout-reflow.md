# Candidate: Animating Top or Left Triggers Main-Thread Reflow
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Animating `top`, `left`, `width`, or `height` triggers expensive main-thread layout reflows on every frame; animate compositor-only `transform` and `opacity` properties instead.
Source Context: Sliding drawer and UI transitions
Evidence: Layout-inducing CSS animations drop below 60fps on mid-tier mobile CPUs, whereas `transform` runs on the GPU compositor.
