# MediaPlayer.setOnPreparedListener() Firing After release() During prepareAsync()

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Clear `MediaPlayer` listeners (`setOnPreparedListener(null)`) before calling `release()` when tearing down an in-flight `prepareAsync()`.
- **Source Context:** Android `MediaPlayer.setOnPreparedListener()` (all Android API levels).
- **Evidence:** Calling `release()` while `prepareAsync()` is in flight can still invoke `OnPreparedListener.onPrepared()` on some devices or APIs, throwing `IllegalStateException` if `start()` is called.
