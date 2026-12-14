# WorkManager Unique REPLACE Policy
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[WorkManager REPLACE]**: REPLACE policy cancels currently running workers immediately -> Use KEEP or APPEND if current work must finish
- **Source Context:** Generic Android WorkManager Enqueue
- **Evidence:** Critical background sync aborts mid-transfer when a new sync is triggered
