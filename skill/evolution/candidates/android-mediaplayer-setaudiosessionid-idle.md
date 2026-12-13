# MediaPlayer.setAudioSessionId() Called After prepare() Throwing IllegalStateException

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Call `mediaPlayer.setAudioSessionId(id)` while the `MediaPlayer` is in the `Idle` state before calling `setDataSource()` or `prepare()`.
- **Source Context:** Android `MediaPlayer.setAudioSessionId()` (API 9+).
- **Evidence:** Calling `setAudioSessionId()` after `setDataSource()` or `prepare()` throws `IllegalStateException`.
