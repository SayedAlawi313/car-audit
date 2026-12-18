# Candidate: Unconditional State Updates During Render Loop

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Do not update component state unconditionally during render; derive values in render or move state changes to an event handler or effect, or React will repeatedly render until it fails.
Source Context: React component state and rendering
Evidence: A state update on every render immediately schedules another render and can trigger React's "Too many re-renders" error.
