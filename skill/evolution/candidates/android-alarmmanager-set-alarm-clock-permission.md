# AlarmManager setAlarmClock Missing PendingIntent
- **Target:** skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[AlarmManager setAlarmClock Missing Info]**: Invoking AlarmManager.setAlarmClock() without providing a valid AlarmClockInfo structure and show-intent PendingIntent throws IllegalArgumentException. -> Pass valid AlarmClockInfo containing trigger time and target PendingIntent.
- **Source Context:** AlarmManager alarm clock scheduling
- **Evidence:** Runtime exception and validation trace for android-alarmmanager-set-alarm-clock-permission
