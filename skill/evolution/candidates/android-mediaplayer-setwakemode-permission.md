# MediaPlayer.setWakeMode() Requiring WAKE_LOCK Manifest Permission

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Declare `android.permission.WAKE_LOCK` in `AndroidManifest.xml` whenever calling `mediaPlayer.setWakeMode(context, PowerManager.PARTIAL_WAKE_LOCK)`.
- **Source Context:** Android `MediaPlayer.setWakeMode()` (all Android API levels).
- **Evidence:** Calling `setWakeMode()` without `android.permission.WAKE_LOCK` throws `SecurityException` or silently fails to hold the wake lock during background playback.
