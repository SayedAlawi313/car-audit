# Candidate: Stale State Closure Inside Interval or Listener
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Reading a state variable inside `setInterval` or a window event listener registered once on mount captures the initial value forever; use functional state updates `setCount(c => c + 1)` or a `useRef` mirror.
Source Context: Polling timer or keyboard shortcut listener
Evidence: Empty dependency arrays `[]` close over the initial render's state snapshot across all future ticks.
