# WorkManager Constraints StorageNotLow Eviction Stall
- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[WorkManager Constraints StorageNotLow Eviction Stall]**: Setting setRequiresStorageNotLow(true) on non-critical background synchronization workers -> Avoid StorageNotLow constraints on background data sync tasks to prevent worker execution cancellation during low internal storage warnings.
- **Source Context:** Generic Android WorkManager worker execution constraints audit
- **Evidence:** WorkManager halts periodic data synchronization tasks when low internal device storage triggers the StorageNotLow constraint threshold.
