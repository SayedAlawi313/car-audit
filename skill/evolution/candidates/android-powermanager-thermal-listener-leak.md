# PowerManager ThermalStatusListener Leak
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[PowerManager ThermalStatusListener Leak]**: Registering `PowerManager.addThermalStatusListener` without an `Executor` dispatches on the main thread, and omitting `removeThermalStatusListener` leaks `Activity`/`Service`; pass a background `Executor` and unregister in `onStop`/`onDestroy`.
- **Source Context:** Generic Android PowerManager thermal monitoring (PR #123)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
