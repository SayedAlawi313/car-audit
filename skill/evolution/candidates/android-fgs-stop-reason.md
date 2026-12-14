# Foreground Service Stop Reason
- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[Service Lifecycle]**: Foreground Services missing onTimeout or STOP_REASON handling in Android 14+ -> Services crash with ANRs when system forcibly stops them; always handle Service.STOP_REASON_ appropriately.
- **Source Context:** Generic Android 14 FGS lifecycle audit
- **Evidence:** Avoids Android 14 foreground service crash policies on resource constraint terminations.
