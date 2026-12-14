# TelephonyManager.getImei() and getDeviceId() SecurityException on API 29+

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Never call `TelephonyManager.getImei()` or `getDeviceId()` in third-party apps targeting API 29+; use `Settings.Secure.ANDROID_ID` or an app-scoped UUID instead.
- **Source Context:** Android 10 (API 29+) `TelephonyManager` device identifier restrictions (`READ_PRIVILEGED_PHONE_STATE`).
- **Evidence:** Calling `getImei()` or `getDeviceId()` on API 29+ throws `SecurityException` for third-party apps because `READ_PRIVILEGED_PHONE_STATE` is restricted to system and device-owner apps.
