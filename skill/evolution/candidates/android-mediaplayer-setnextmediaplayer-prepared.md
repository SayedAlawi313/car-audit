# MediaPlayer.setNextMediaPlayer() Requiring Prepared nextMediaPlayer

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Ensure `nextMediaPlayer` has reached the `Prepared` state (via `prepare()` or `prepareAsync()`) before passing it to `mediaPlayer.setNextMediaPlayer(nextMediaPlayer)`.
- **Source Context:** Android `MediaPlayer.setNextMediaPlayer()` (API 16+).
- **Evidence:** Calling `setNextMediaPlayer(nextPlayer)` before `nextPlayer` is prepared throws `IllegalArgumentException` or `IllegalStateException`.
