# MediaPlayer.setScreenOnWhilePlaying(true) Ignored When Using setSurface()

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Use `Modifier.keepScreenOn()` or `WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON` rather than relying on `MediaPlayer.setScreenOnWhilePlaying(true)` when rendering via `setSurface(Surface)`.
- **Source Context:** Android `MediaPlayer.setScreenOnWhilePlaying()` (all Android API levels).
- **Evidence:** `setScreenOnWhilePlaying(true)` only works with `setDisplay(SurfaceHolder)` and has no effect when using `setSurface(Surface)`.
