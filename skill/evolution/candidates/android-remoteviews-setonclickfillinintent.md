# RemoteViews Collection Items Using setOnClickPendingIntent() Instead of setOnClickFillInIntent()

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Call `setPendingIntentTemplate()` on the App Widget collection container and `setOnClickFillInIntent()` on each item instead of `setOnClickPendingIntent()` on individual collection items.
- **Source Context:** Android `RemoteViews` App Widget collections (`ListView`, `GridView`, `StackView`, API 11+).
- **Evidence:** Calling `setOnClickPendingIntent()` on individual collection items in an App Widget is unsupported and silently ignored on tap.
