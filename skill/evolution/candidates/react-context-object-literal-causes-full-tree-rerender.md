# Candidate: Unmemoized React Context Value Triggers Full Rerenders
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Passing a newly allocated inline object `{ user, login }` as a React Context `value` re-renders every consumer on each parent render; memoize the context value with `useMemo` or split state and dispatch contexts.
Source Context: Application-wide auth or theme provider
Evidence: Object reference inequality on every render forces all `useContext` subscribers to re-render unnecessarily.
