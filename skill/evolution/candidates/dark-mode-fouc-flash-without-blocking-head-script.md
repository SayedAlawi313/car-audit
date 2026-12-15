# Candidate: Dark Mode Flash of Unstyled Content Before Hydration
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Reading the user's saved theme from `localStorage` only after React hydrates causes a bright white Flash of Unstyled Content (FOUC) on dark-mode loads; apply the theme class in a tiny synchronous inline `<head>` script before first paint.
Source Context: SSR web app with persisted dark mode
Evidence: Deferring theme class application to `useEffect` paints at least one light frame before switching to dark.
