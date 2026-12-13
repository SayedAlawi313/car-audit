# NotificationChannel Importance Downgrade Block
- **Target:** $(System.Collections.Hashtable.Target)
- **Rule:** * **[NotificationChannel Importance Downgrade Lock]**: Attempting to programmatically modify notification channel importance or sound after channel creation is blocked by Android system rules. -> Delete existing notification channel and recreate with new configuration if importance must change.
- **Source Context:** Notification channel importance settings
- **Evidence:** Runtime exception and validation trace for android-notification-manager-importance-downgrade
