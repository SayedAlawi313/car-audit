# WallpaperManager Synchronous I/O and Policy Gate
- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WallpaperManager Synchronous I/O and Policy Gate]**: Calling `WallpaperManager.setBitmap()` or `setStream()` on the main thread performs synchronous IPC/disk I/O that triggers ANRs, and calling it without checking `isSetWallpaperAllowed()` (API 24+) or `SET_WALLPAPER` permission fails silently or throws `SecurityException` -> Verify `isSetWallpaperAllowed()` on API 24+ and dispatch `setBitmap()`/`setStream()` on a background I/O dispatcher.
- **Source Context:** Generic Android WallpaperManager runtime audit
- **Evidence:** `StrictMode` disk/IPC violation on main thread during `WallpaperManager.setBitmap()`, or `SecurityException` when `SET_WALLPAPER` is missing.
