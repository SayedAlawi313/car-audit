# Candidate: Web History API State PushState Browser Back Desync
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Calling window.history.pushState without attaching a popstate window event listener desynchronizes client UI state from browser URL on back navigation. Listen for popstate events to sync client router state.
Source Context: Client-side single page application router
Evidence: Page URL changes on browser Back click but rendered view content remains stuck on previous route state
