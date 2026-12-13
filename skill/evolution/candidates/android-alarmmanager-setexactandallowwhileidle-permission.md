# AlarmManager Exact Alarm Permission
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Exact Alarm Permission]**: API 31+ throws SecurityException for exact alarms -> Request SCHEDULE_EXACT_ALARM or use inexact
- **Source Context:** Generic Android AlarmManager scheduling
- **Evidence:** java.lang.SecurityException: Caller does not have SCHEDULE_EXACT_ALARM permission
