# WorkManager Battery Constraints
- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[Work Constraints]**: Scheduling heavy background work without setRequiresBatteryNotLow -> Causes jobs to run during critical battery states, harming user experience and triggering OS restrictions; always specify battery constraints for deferrable syncs.
- **Source Context:** Generic Android WorkManager scheduling audit
- **Evidence:** Prevents App Standby Buckets from penalizing the app for excessive battery drain during low power modes.
