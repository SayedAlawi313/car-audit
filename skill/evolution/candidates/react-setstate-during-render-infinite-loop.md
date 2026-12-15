# Candidate: Unconditional setState During Render Causes Infinite Loop
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Calling `setState` unconditionally inside the component render body triggers an immediate synchronous re-render loop until React throws `Too many re-renders`; derive values during render or move state updates into event handlers and `useEffect`.
Source Context: React component state management
Evidence: Render functions must remain pure; mutating state during render restarts reconciliation infinitely.
