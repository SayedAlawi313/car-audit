# AlarmManager setExact API 34+
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[setExact Permission Denied]**: Android 14+ defaults SCHEDULE_EXACT_ALARM to denied -> Gracefully handle SecurityException and prompt user via ACTION_REQUEST_SCHEDULE_EXACT_ALARM
- **Source Context:** Generic Android AlarmManager scheduling
- **Evidence:** java.lang.SecurityException: Caller does not have SCHEDULE_EXACT_ALARM permission
