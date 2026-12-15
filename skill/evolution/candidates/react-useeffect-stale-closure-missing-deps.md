# Candidate: React useEffect Stale Closure From Omitted Dependencies

Target: skill/playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Omitting referenced state or props from a React `useEffect` dependency array (or silencing `exhaustive-deps`) traps the callback in a stale closure reading initial values. Include all reactive dependencies or use functional state updates (`setState(prev => ...)`).
Source Context: React component running an interval timer or event listener inside useEffect
Evidence: An interval callback with `[]` dependencies repeatedly reads the initial `count` of `0` instead of incrementing.
