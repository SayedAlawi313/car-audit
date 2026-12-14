# AppWidgetProvider onUpdate
- **Target:** skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[AppWidget onUpdate]**: Only fires if widget is active -> Broadcast custom intents and verify appWidgetIds exist before fetching data
- **Source Context:** Generic Android AppWidgetProvider
- **Evidence:** Widget fails to update data after app reboot if not actively placed on home screen
