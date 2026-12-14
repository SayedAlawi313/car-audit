# SurfaceHolder lockCanvas Render Thread Join
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[SurfaceHolder lockCanvas Render Thread Join]**: Calling `SurfaceHolder.lockCanvas()` from a background render thread after `surfaceDestroyed()` throws `IllegalArgumentException` or deadlocks; stop and `join()` the render thread synchronously inside `surfaceDestroyed()`.
- **Source Context:** Generic Android SurfaceHolder lifecycle synchronization (PR #130)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
