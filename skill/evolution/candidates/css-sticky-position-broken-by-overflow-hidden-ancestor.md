# Candidate: Ancestor overflow: hidden Breaks position: sticky
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Applying `overflow: hidden` or `overflow-x: hidden` to any ancestor of a `position: sticky` element silently disables sticky positioning; use `overflow: clip` on ancestors instead.
Source Context: Sticky sidebar or table header layout
Evidence: CSS `overflow: hidden` creates a scroll container that traps sticky positioning, whereas `overflow: clip` does not.
