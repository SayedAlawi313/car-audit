# HandlerThread quitSafely
- **Target:** skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[HandlerThread quit]**: quit() drops pending messages abruptly -> Use quitSafely() to allow scheduled messages to process before thread terminates
- **Source Context:** Generic Android HandlerThread lifecycle
- **Evidence:** Critical file cleanup task dropped because background thread was killed immediately
