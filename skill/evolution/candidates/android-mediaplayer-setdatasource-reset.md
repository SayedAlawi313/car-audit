# MediaPlayer.setDataSource() Without reset() Throwing IllegalStateException

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Call `mediaPlayer.reset()` before calling `setDataSource()` when reusing an already-initialized or completed `MediaPlayer` instance.
- **Source Context:** Android `MediaPlayer.setDataSource()` state machine (all Android API levels).
- **Evidence:** Calling `setDataSource()` on a `MediaPlayer` that is not in the `Idle` state throws `IllegalStateException`.
