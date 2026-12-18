# Candidate: Close Browser Contexts After Automation Jobs

Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Close both browser contexts and browser processes in a `finally` block after each automation job so exceptions do not leave Chromium processes and resources running.
Source Context: Server-side browser automation worker
Evidence: Skipping browser cleanup after an exception leaves processes running and consumes resources needed by later jobs.
