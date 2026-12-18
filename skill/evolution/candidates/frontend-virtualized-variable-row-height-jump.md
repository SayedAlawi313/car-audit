# Candidate: Fixed Virtual Row Heights Cause Scroll Jumps

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Use a virtualizer that measures dynamic row heights rather than a fixed size estimate when items vary; cumulative estimate error shifts scroll offsets and can jump the viewport.
Source Context: Virtualized web table or feed with variable-length content
Evidence: Repeated differences between estimated and rendered row heights accumulate into incorrect scroll offsets.
