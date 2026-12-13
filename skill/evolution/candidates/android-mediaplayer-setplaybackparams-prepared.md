# MediaPlayer.setPlaybackParams() Called Before prepare() Throwing IllegalStateException

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Apply `mediaPlayer.playbackParams = ...` only after `OnPreparedListener` fires (never before `prepare()` or `prepareAsync()` completes).
- **Source Context:** Android `MediaPlayer.setPlaybackParams()` (API 23+).
- **Evidence:** Calling `setPlaybackParams()` before `prepare()` completes throws `IllegalStateException` (or `IllegalArgumentException` for invalid speeds).
