# Candidate: Blocked Schema Migration
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Listen for the `versionchange` event on active IndexedDB connections and call `close()` immediately to allow other tabs to upgrade the database schema.
Source Context: PWA IndexedDB setup
Evidence: The new deployment hung indefinitely for users because an old tab open in the background refused to release its lock on the database.
