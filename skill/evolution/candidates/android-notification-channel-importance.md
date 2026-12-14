# NotificationChannel importance
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[NotificationChannel Importance]**: Code changes to importance are ignored after creation -> Delete and recreate the channel if importance must be upgraded (requires new ID)
- **Source Context:** Generic Android NotificationChannel
- **Evidence:** Notification still plays silently despite code changing importance to HIGH
