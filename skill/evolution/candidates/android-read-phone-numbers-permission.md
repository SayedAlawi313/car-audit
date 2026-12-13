# Android 11+ READ_PHONE_NUMBERS Required Instead of READ_PHONE_STATE for getLine1Number()

- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[Android 11+ READ_PHONE_NUMBERS Required Instead of READ_PHONE_STATE for getLine1Number()]**: Requesting `READ_PHONE_STATE` on apps targeting API 30+ (and API 33+) no longer grants access to `TelephonyManager.getLine1Number()`, throwing `SecurityException` -> Declare and request `Manifest.permission.READ_PHONE_NUMBERS` at runtime when reading the device phone number, reserving `READ_PHONE_STATE` for call/network state.
- **Source Context:** Generic Android READ_PHONE_NUMBERS permission runtime audit
- **Evidence:** Calling `TelephonyManager.getLine1Number()` on API 30+ with only `READ_PHONE_STATE` throws `SecurityException` without `READ_PHONE_NUMBERS`
