# Candidate: Lazy Route Needs Suspense and Error Recovery

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Wrap `React.lazy()` route chunks in a `Suspense` fallback and an error boundary with a recovery path; a failed dynamic import otherwise leaves the route in an uncaught render error on flaky networks or stale deployments.
Source Context: Code-split single-page application router
Evidence: A rejected dynamic import propagates during rendering unless an error boundary handles it.
