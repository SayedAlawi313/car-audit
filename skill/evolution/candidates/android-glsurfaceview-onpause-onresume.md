# GLSurfaceView Missing onPause and onResume
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[GLSurfaceView Missing onPause and onResume]**: Hosting a `GLSurfaceView` without forwarding `onPause()` and `onResume()` from the parent `Activity` or `Fragment` leaves the GL render thread running in the background and causes EGL context loss or crashes on resume -> Always call `glSurfaceView.onPause()` in `onPause()` and `glSurfaceView.onResume()` in `onResume()`, and use `queueEvent()` to communicate with the render thread.
- **Source Context:** Generic Android GLSurfaceView lifecycle audit
- **Evidence:** Background GL render thread continues consuming GPU/battery or throws `EGL_BAD_SURFACE` after backgrounding when `glSurfaceView.onPause()` is omitted.
