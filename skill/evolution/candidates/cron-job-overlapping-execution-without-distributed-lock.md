# Candidate: Scheduled Cron Job Overlapping Without Lock
Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Running scheduled jobs without a distributed lease or advisory lock allows slow runs to overlap with the next tick and double-process records; acquire a TTL-bounded lock before executing.
Source Context: Periodic billing or sync cron worker
Evidence: A 90-second job on a 60-second schedule spawns concurrent overlapping workers that race on the same batch.
