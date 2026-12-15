# Candidate: React Portal Synthetic Events Bubble to Parent Tree
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Assuming React Portal children do not bubble synthetic events to parent React components outside the DOM subtree causes unexpected click-outside or card-click triggers; call `e.stopPropagation()` on portal boundaries or check `domNode.contains(e.target)`.
Source Context: Modal or dropdown rendered via createPortal
Evidence: React propagates events along the React fiber tree rather than the physical DOM tree.
