# AlarmManager Exact Alarm Security Exception
- **Target:** `skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[AlarmManager Exact Alarm Security Exception]**: Calling setExactAndAllowWhileIdle() on Android 14+ throws a SecurityException if the user revokes SCHEDULE_EXACT_ALARM -> Check AlarmManager.canScheduleExactAlarms() before calling exact alarm APIs and prompt the user gracefully.
- **Source Context:** Generic Android runtime and UI audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-3)
