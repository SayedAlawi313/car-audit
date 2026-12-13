# Jetpack App Startup Multiple ContentProvider Launch Latency vs Initializer

- **Target:** `playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[Jetpack App Startup Multiple ContentProvider Launch Latency vs Initializer]**: Declaring separate `ContentProvider`s per library/SDK slows cold app startup before `Application.onCreate()`, while omitting transitive dependencies from `Initializer.dependencies()` causes out-of-order initialization -> Consolidate startup hooks into `androidx.startup.Initializer<T>` under `InitializationProvider` and declare all prerequisite initializers in `dependencies()` (no duplicate `<meta-data>` needed for transitive deps).
- **Source Context:** Generic Android Jetpack App Startup InitializationProvider audit
- **Evidence:** Separate `ContentProvider`s increase cold-start latency before `Application.onCreate()`, and omitting `Initializer.dependencies()` causes out-of-order initialization
