# BroadcastReceiver abortBroadcast Non-Ordered
- **Target:** skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[abortBroadcast Non-Ordered]**: Calling abortBroadcast on normal broadcasts throws exception -> Check isOrderedBroadcast before aborting
- **Source Context:** Generic Android BroadcastReceiver processing
- **Evidence:** java.lang.RuntimeException: BroadcastReceiver trying to return result during a non-ordered broadcast
