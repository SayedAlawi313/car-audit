# AlarmManager `BOOT_COMPLETED` Reboot Amnesia
- **Target:** `skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[AlarmManager `BOOT_COMPLETED` Reboot Amnesia]**: Scheduling `AlarmManager` alarms without a `BOOT_COMPLETED` `BroadcastReceiver` silently wipes all pending alarms on device reboot -> Register `ACTION_BOOT_COMPLETED` and reschedule active alarms from local DB on boot.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
