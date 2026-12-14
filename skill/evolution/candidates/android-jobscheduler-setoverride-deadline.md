# JobInfo setOverrideDeadline
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[OverrideDeadline Constraints]**: Deadline executes job even if constraints (like UNMETERED) fail -> Worker must manually re-verify constraints before doing work
- **Source Context:** Generic Android JobScheduler
- **Evidence:** Large download runs on cellular data because the deadline was reached
