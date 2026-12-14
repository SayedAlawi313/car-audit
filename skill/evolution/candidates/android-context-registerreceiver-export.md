# registerReceiver RECEIVER_EXPORTED
- **Target:** skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[registerReceiver Export]**: API 33+ throws if export flag missing -> Add Context.RECEIVER_NOT_EXPORTED or RECEIVER_EXPORTED
- **Source Context:** Generic Android BroadcastReceiver registration
- **Evidence:** java.lang.SecurityException: One of RECEIVER_EXPORTED or RECEIVER_NOT_EXPORTED should be specified
