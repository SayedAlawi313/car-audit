# MediaPlayer.create() Returning null on Corrupt or Unsupported Resources

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Always null-check the `MediaPlayer?` returned by `MediaPlayer.create(context, resId)` before calling `start()` or `setOnCompletionListener()`.
- **Source Context:** Android `MediaPlayer.create()` (all Android API levels).
- **Evidence:** `MediaPlayer.create()` returns `null` if creation fails (such as on corrupt or unsupported media resources), throwing `NullPointerException` if dereferenced directly.
