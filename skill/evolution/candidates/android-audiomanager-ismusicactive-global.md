# AudioManager.isMusicActive Returning true for Other Apps Playback

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Track your own player's playback state (such as `MediaPlayer.isPlaying` or ExoPlayer `isPlaying`) instead of checking `audioManager.isMusicActive`.
- **Source Context:** Android `AudioManager.isMusicActive()` (API 1+).
- **Evidence:** `audioManager.isMusicActive` returns `true` whenever any app on the device is playing audio, not just the current app.
