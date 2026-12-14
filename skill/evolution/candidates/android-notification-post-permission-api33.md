# POST_NOTIFICATIONS API 33+
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[POST_NOTIFICATIONS Missing]**: Posting without permission on Android 13+ fails silently -> Request POST_NOTIFICATIONS runtime permission before notifying
- **Source Context:** Generic Android NotificationManager posting
- **Evidence:** NotificationManagerCompat.notify() does not display notification on Android 13 devices
