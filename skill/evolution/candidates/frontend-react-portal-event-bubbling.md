# Candidate: React Portal Events Bubble Through the React Tree

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Account for synthetic events from React portals bubbling through the React component tree even when their DOM nodes are elsewhere; stop propagation at the portal boundary or check the event target before triggering parent actions.
Source Context: React application with portal-based menus or dialogs
Evidence: A click inside a portal can invoke an ancestor React handler outside the portal's DOM subtree.
