# MediaPlayer.setOnCompletionListener() Triggering Stale Callbacks During reset()

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Clear `mediaPlayer.setOnCompletionListener(null)` before calling `reset()` or `release()` during track switching or teardown.
- **Source Context:** Android `MediaPlayer.setOnCompletionListener()` (all Android API levels).
- **Evidence:** Leaving `OnCompletionListener` attached during `reset()` or teardown can trigger stale completion callbacks.
