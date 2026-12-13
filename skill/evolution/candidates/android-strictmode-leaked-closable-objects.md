# StrictMode VmPolicy detectLeakedClosableObjects in Debug Builds

- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[StrictMode VmPolicy detectLeakedClosableObjects in Debug Builds]**: Unclosed `Closeable` streams, cursors, or sockets silently leak file descriptors until GC finalization, causing `Too many open files` crashes in production -> Enable `StrictMode.VmPolicy.Builder().detectLeakedClosableObjects().penaltyLog()` in `BuildConfig.DEBUG` builds and wrap all `Closeable` resources in Kotlin `.use { ... }` or Java `try-with-resources`.
- **Source Context:** Generic Android StrictMode VmPolicy runtime audit
- **Evidence:** Unclosed `Closeable` resources leak file descriptors until GC finalization, leading to `Too many open files` crashes
