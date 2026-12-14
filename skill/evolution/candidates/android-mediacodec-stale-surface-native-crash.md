# `MediaCodec` stale `Surface` native crash
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[`MediaCodec` stale `Surface` native crash]**: - **`MediaCodec` stale `Surface` native crash**: Destroying a `SurfaceView`/`SurfaceTexture` while `ExoPlayer` or `MediaCodec` is actively decoding frames to it causes a native `SIGSEGV` or `IllegalStateException`; call `player.clearVideoSurface()` in `surfaceDestroyed()` or `onDestroyView()`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
