# LauncherApps Callback Leak on Teardown
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[LauncherApps Callback Leak on Teardown]**: Registering a `LauncherApps.Callback` via `launcherApps.registerCallback()` without calling `unregisterCallback()` on teardown leaks `Activity`/`Service` references and binder callbacks -> Pair `registerCallback()` with `launcherApps.unregisterCallback(callback)` in `onDestroy()`/`onStop()`.
- **Source Context:** Generic Android LauncherApps package-monitoring audit
- **Evidence:** Retained `LauncherApps.Callback` continues receiving package-change callbacks after the host `Activity` is destroyed.
