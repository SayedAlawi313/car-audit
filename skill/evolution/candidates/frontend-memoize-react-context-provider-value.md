# Candidate: Memoize React Context Provider Values

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Memoize object-valued React Context provider values or split state from dispatch; allocating a new value object on each parent render notifies every consumer even when its contents are unchanged.
Source Context: React application with shared authentication or UI state
Evidence: A new object identity for the provider value causes subscribed consumers to render again.
