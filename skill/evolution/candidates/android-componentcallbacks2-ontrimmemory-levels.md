# ComponentCallbacks2 onTrimMemory Deprecated Levels
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[ComponentCallbacks2 onTrimMemory Deprecated Levels]**: Relying on `TRIM_MEMORY_RUNNING_*` or `TRIM_MEMORY_COMPLETE` in `ComponentCallbacks2.onTrimMemory(int)` on Android 14+ (API 34) misses memory-pressure signals because non-UI trim levels were deprecated in favor of `TRIM_MEMORY_UI_HIDDEN` and `TRIM_MEMORY_BACKGROUND` -> Handle `TRIM_MEMORY_UI_HIDDEN` and `TRIM_MEMORY_BACKGROUND` to release caches, and use `ActivityManager.getMyMemoryState()` or `OnLowMemory` rather than deprecated running/complete constants.
- **Source Context:** Generic Android memory-management lifecycle audit
- **Evidence:** On API 34+, `TRIM_MEMORY_RUNNING_MODERATE`/`LOW`/`CRITICAL` are deprecated and no longer reliably dispatched to backgrounded components.
