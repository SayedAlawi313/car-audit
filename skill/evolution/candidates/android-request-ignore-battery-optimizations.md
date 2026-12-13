# Play Policy Rejection & SecurityException on ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS

- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[Play Policy Rejection & SecurityException on ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS]**: Launching `Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` without declaring `REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` throws `SecurityException` (or triggers Google Play policy rejection when not strictly required by core functionality) -> Check `powerManager.isIgnoringBatteryOptimizations(packageName)` first, use `WorkManager` / FCM for normal background work, and only declare `REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` for Play-exempt core use cases.
- **Source Context:** Generic Android Doze / Battery Optimization runtime audit
- **Evidence:** Launching `ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` without `REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` throws `SecurityException` and risks Play policy rejection
