# MediaPlayer.seekTo() Returning Stale currentPosition Before OnSeekCompleteListener

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Wait for `MediaPlayer.OnSeekCompleteListener.onSeekComplete()` before reading `mediaPlayer.currentPosition` or updating seek-bar UI after calling `seekTo()`.
- **Source Context:** Android `MediaPlayer.OnSeekCompleteListener` (all Android API levels).
- **Evidence:** `MediaPlayer.seekTo()` is asynchronous; reading `currentPosition` immediately after `seekTo()` returns the stale pre-seek position until `onSeekComplete()` fires.
