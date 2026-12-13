# MediaPlayer.setVolume() Unclamped Values Exceeding 0.0f..1.0f

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Clamp both `leftVolume` and `rightVolume` to `0.0f..1.0f` before calling `mediaPlayer.setVolume(leftVolume, rightVolume)`.
- **Source Context:** Android `MediaPlayer.setVolume()` (all Android API levels).
- **Evidence:** Passing values outside `0.0f..1.0f` to `setVolume()` does not amplify audio beyond `1.0f` and behaves inconsistently across OEMs.
