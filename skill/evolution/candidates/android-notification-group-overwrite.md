# Notification Channel Group Overwrite State Loss
- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[Notification Channel Group Overwrite State Loss]**: Calling NotificationManager.createNotificationChannelGroup() on an already existing group ID with modified properties (like a new name) resets user-modified channel configurations tied to that group on some OEM implementations -> Check NotificationManager.getNotificationChannelGroups() and only create/update the group if it doesn't exist or if a critical localized name change is required.
- **Source Context:** Generic Android Push Notifications and System UI audit
- **Evidence:** User complains that custom vibration/sound settings for notification channels reset to defaults after an app update that recreates the notification channel group.
