# Candidate: Suppressing exhaustive-deps Leaves Stale Effect Closures
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Suppressing `exhaustive-deps` lint warnings and omitting callback or prop dependencies from `useEffect` leaves effects executing stale closures; include all reactive dependencies or extract stable event logic.
Source Context: React effect synchronization
Evidence: Disabling the linter hides bugs where prop updates never re-sync subscriptions or timers.
