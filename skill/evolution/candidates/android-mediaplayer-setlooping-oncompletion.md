# MediaPlayer.setLooping(true) Suppressing OnCompletionListener

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Do not rely on `OnCompletionListener.onCompletion()` for loop counting or end-of-track callbacks when `mediaPlayer.isLooping = true` is enabled; seek or restart manually in `onCompletion()` if per-loop callbacks are needed.
- **Source Context:** Android `MediaPlayer.setLooping()` (all Android API levels).
- **Evidence:** Enabling `setLooping(true)` suppresses `OnCompletionListener.onCompletion()` at the end of each loop iteration, so handlers relying on `onCompletion` never fire.
