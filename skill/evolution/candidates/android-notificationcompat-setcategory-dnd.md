# NotificationCompat.Builder.setCategory() Omitted for Calls and Alarms Under DND

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Set `NotificationCompat.Builder.setCategory()` (such as `CATEGORY_CALL`, `CATEGORY_ALARM`, or `CATEGORY_MESSAGE`) on time-sensitive notifications so Do Not Disturb priority allowlists can permit them.
- **Source Context:** Android `NotificationCompat.Builder.setCategory()` (API 21+).
- **Evidence:** Omitting `setCategory()` prevents Do Not Disturb priority-only allowlists from letting critical call, alarm, or message notifications through.
