# Deprecated PhoneStateListener Migration to TelephonyCallback (API 31+)

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Deprecated PhoneStateListener Migration to TelephonyCallback (API 31+)]**: Using deprecated `PhoneStateListener` and `TelephonyManager.listen()` on Android 12+ (API 31+) exposes privacy-restricted phone-number callbacks and triggers deprecation/permission issues -> Gate on `Build.VERSION.SDK_INT >= Build.VERSION_CODES.S` and use `telephonyManager.registerTelephonyCallback(executor, callback)` with modular `TelephonyCallback.CallStateListener` (and `unregisterTelephonyCallback()` on teardown).
- **Source Context:** Generic Android TelephonyCallback API 31+ migration audit
- **Evidence:** Deprecated `PhoneStateListener` triggers permission/deprecation issues on API 31+ where `registerTelephonyCallback()` is required
