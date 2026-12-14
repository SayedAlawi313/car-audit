# PendingIntent getBroadcast FLAG_UPDATE_CURRENT
- **Target:** skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[PendingIntent getBroadcast]**: Without FLAG_UPDATE_CURRENT, extras aren't updated on reuse -> Pass FLAG_UPDATE_CURRENT to replace intent extras
- **Source Context:** Generic Android PendingIntent parameters
- **Evidence:** Alarm triggers with old stale extras instead of newly scheduled data
