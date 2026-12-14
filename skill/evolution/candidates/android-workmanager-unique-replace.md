# WorkManager Unique REPLACE Policy
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[WorkManager REPLACE]**: REPLACE policy cancels currently running workers immediately -> Use KEEP or APPEND if current work must finish
- **Source Context:** Generic Android WorkManager Enqueue
- **Evidence:** Critical background sync aborts mid-transfer when a new sync is triggered
