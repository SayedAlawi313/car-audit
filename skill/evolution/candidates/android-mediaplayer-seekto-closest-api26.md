# MediaPlayer.seekTo(msec) Snapping to SEEK_PREVIOUS_SYNC Instead of SEEK_CLOSEST

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Pass `MediaPlayer.SEEK_CLOSEST` to `mediaPlayer.seekTo(msec, MediaPlayer.SEEK_CLOSEST)` on API 26+ when frame-accurate seeking is required.
- **Source Context:** Android `MediaPlayer.seekTo()` (API 26+).
- **Evidence:** Single-argument `seekTo(msec)` defaults to `SEEK_PREVIOUS_SYNC`, snapping backward to the nearest keyframe rather than the requested timestamp.
