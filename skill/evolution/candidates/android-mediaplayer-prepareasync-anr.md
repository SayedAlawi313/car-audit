# MediaPlayer.prepare() Blocking Main Thread Instead of prepareAsync()

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Use `MediaPlayer.prepareAsync()` with an `OnPreparedListener` instead of synchronous `prepare()` when preparing network streams or large media files on the main thread.
- **Source Context:** Android `MediaPlayer` preparation (all Android API levels).
- **Evidence:** Calling synchronous `MediaPlayer.prepare()` on the main thread blocks UI rendering until buffering completes and triggers ANRs.
