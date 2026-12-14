# API 34+ Dynamic `BroadcastReceiver` Export Crash
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[API 34+ Dynamic `BroadcastReceiver` Export Crash]**: Calling `Context.registerReceiver()` on `targetSdk >= 34` without `RECEIVER_EXPORTED` or `RECEIVER_NOT_EXPORTED` for non-system broadcasts throws `SecurityException` -> Pass `ContextCompat.RECEIVER_NOT_EXPORTED` (internal) or `RECEIVER_EXPORTED` (cross-app) explicitly.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
