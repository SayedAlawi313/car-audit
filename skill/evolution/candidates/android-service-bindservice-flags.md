# Service bindService BIND_ABOVE_CLIENT
- **Target:** skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[BIND_ABOVE_CLIENT]**: Binding with ABOVE_CLIENT can cause UI thread starvation -> Use BIND_WAIVE_PRIORITY or 0 unless absolutely necessary
- **Source Context:** Generic Android Service Binding
- **Evidence:** App becomes unresponsive as bounded background service consumes all CPU priority
