# AlarmManager SCHEDULE_EXACT_ALARM Security Exception
- **Target:** $(System.Collections.Hashtable.Target)
- **Rule:** * **[AlarmManager Exact Alarm Security Exception]**: Calling setExactAndAllowWhileIdle on API 33+ without SCHEDULE_EXACT_ALARM permission or USE_EXACT_ALARM throws SecurityException. -> Check AlarmManager.canScheduleExactAlarms() before scheduling exact alarms.
- **Source Context:** AlarmManager exact alarms
- **Evidence:** Runtime exception and validation trace for android-alarmmanager-exact-alarm
