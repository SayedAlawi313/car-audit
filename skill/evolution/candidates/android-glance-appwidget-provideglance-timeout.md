# GlanceAppWidget provideGlance Timeout
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[GlanceAppWidget provideGlance Timeout]**: Performing slow network/DB I/O directly inside `GlanceAppWidget.provideGlance()` hits `TimeoutCancellationException` and leaves the widget blank; prefetch into `Room` via `CoroutineWorker` and call `provideContent {}` with cached state.
- **Source Context:** Generic Android Jetpack Glance AppWidget lifecycle (PR #131)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
