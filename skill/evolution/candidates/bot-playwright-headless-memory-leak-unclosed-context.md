# Candidate: Unclosed Browser Context Leaks Zombie Chromium Processes
Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Closing only the page or letting exceptions skip `browser.close()` in browser automation leaks zombie Chromium processes; wrap each automation job in `try/finally` to close both context and browser.
Source Context: Headless browser automation worker
Evidence: Unhandled timeouts leave orphaned renderer processes consuming RAM until the host crashes.
