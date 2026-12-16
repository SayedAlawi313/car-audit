# Candidate: Unhandled Context Loss
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Always listen for `webglcontextlost` and `webglcontextrestored` events to gracefully pause and rebuild your graphics state when the OS reclaims the GPU.
Source Context: Data visualization dashboard
Evidence: The map visualization permanently turned into a black rectangle when the laptop went to sleep and woke back up.
