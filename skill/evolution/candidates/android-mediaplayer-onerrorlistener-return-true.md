# MediaPlayer.OnErrorListener Returning false Triggering OnCompletionListener

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Register a `MediaPlayer.OnErrorListener` and return `true` when handling playback errors so `OnCompletionListener.onCompletion()` is not invoked on failure.
- **Source Context:** Android `android.media.MediaPlayer` error handling (all Android API levels).
- **Evidence:** Returning `false` from `OnErrorListener.onError()` (or omitting `setOnErrorListener`) causes `MediaPlayer` to fall through to `OnCompletionListener.onCompletion()`, triggering false playback-finished state transitions.
