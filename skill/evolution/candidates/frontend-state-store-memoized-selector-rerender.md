# Candidate: Web State Store Selector Inline Reference Re-render Loop
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Subscribing to global state stores using inline object instantiation in state selectors forces component re-renders on every store change. Use memoized selectors to maintain reference stability.
Source Context: Single-page application global state store
Evidence: Dashboard UI components re-render continuously whenever unrelated background state updates occur
