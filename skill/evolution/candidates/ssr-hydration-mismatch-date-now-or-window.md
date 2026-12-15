# Candidate: SSR Hydration Mismatch From Client-Only Globals
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Reading `window.innerWidth`, `localStorage`, or `Date.now()` during initial render in SSR apps produces different HTML on server and client, triggering hydration errors; defer client-only reads to `useEffect`.
Source Context: Server-rendered React or Next.js application
Evidence: Server HTML differs from the first client render pass, forcing React to discard SSR markup and re-render.
