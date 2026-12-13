# Exact Alarm Permission Revocation Crash on Android 13+
- **Target:** $target
- **Rule:** * **[Exact Alarm Permission Revocation Crash on Android 13+]**: Using SCHEDULE_EXACT_ALARM without proper initialization or lifecycle boundary checks causes runtime instability, state desynchronization, or unhandled exceptions under concurrent operations. -> Ensure strict lifecycle-aware initialization, transactional bounds checking, and defensive fallback handling.
- **Source Context:** Generic Android SCHEDULE_EXACT_ALARM runtime audit
- **Evidence:** Scheduling AlarmManager exact alarms without checking canScheduleExactAlarms() throws SecurityException on OS permission revocation.
