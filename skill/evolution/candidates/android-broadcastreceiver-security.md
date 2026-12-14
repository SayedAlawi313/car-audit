# BroadcastReceiver Exported Intent Redirection
- **Target:** skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[BroadcastReceiver Exported Intent Redirection]**: Registering BroadcastReceiver with android:exported='true' without permission checks allows malicious apps to send spoofed intents. -> Set android:exported='false' or enforce signature-level protection permissions on all custom broadcast receivers.
- **Source Context:** BroadcastReceiver security
- **Evidence:** Runtime exception and validation trace for android-broadcastreceiver-security
