# Candidate: Async Effect Fetch Without AbortController Race
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Fetching inside `useEffect` without an `AbortController` cleanup lets slower earlier responses overwrite newer state when dependencies change rapidly; pass `controller.signal` to `fetch` and abort in the cleanup function.
Source Context: Client-side search and filter UI
Evidence: Rapid typing triggers out-of-order network responses that clobber the latest query results.
