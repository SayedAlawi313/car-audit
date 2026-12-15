# Candidate: React Server Component Hydration Mismatch on Transient Timestamps

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Rendering dynamic timestamps (`new Date()`) during SSR causes text content mismatch -> Use `suppressHydrationWarning` or defer date rendering to `useEffect`.
Source Context: React SSR frontend hydration architecture audit
Evidence: Console warning React hydration error where server output differs from initial client render.
