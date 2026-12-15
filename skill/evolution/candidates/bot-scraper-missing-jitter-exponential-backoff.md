# Candidate: Fixed-Interval Bot Retries Trigger Thundering Herd
Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Retrying failed third-party API calls with fixed-interval loops amplifies thundering-herd outages and triggers IP bans; use exponential backoff with full random jitter and respect `Retry-After`.
Source Context: Automated webhook or integration worker
Evidence: Synchronized fixed-interval retries hammer recovering upstream services at exact intervals.
