# Candidate: Apply Saved Theme Before First Paint

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Apply the saved color theme before first paint rather than waiting for client hydration; otherwise a dark-mode visit can flash the default light theme.
Source Context: Server-rendered application with saved theme preference
Evidence: Reading the theme only after hydration allows the browser to paint the default theme before the preference is applied.
