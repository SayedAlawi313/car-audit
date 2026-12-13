# MediaPlayer.setSurface(null) Omitted Before Releasing SurfaceTexture

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Call `mediaPlayer.setSurface(null)` before calling `surface.release()` or releasing the underlying `SurfaceTexture`.
- **Source Context:** Android `MediaPlayer.setSurface()` (API 14+).
- **Evidence:** Releasing a `Surface` or `SurfaceTexture` while `MediaPlayer` is still attached to it can cause native EGL or SurfaceTexture errors.
