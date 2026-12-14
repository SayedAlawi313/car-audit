# Android Keystore setUnlockedDeviceRequired(true) Failing When Device Is Locked

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Do not set `setUnlockedDeviceRequired(true)` on Android Keystore keys that must be accessed from background workers or push handlers while the device is locked, or handle `UserNotAuthenticatedException` gracefully.
- **Source Context:** Android Keystore `KeyGenParameterSpec.Builder.setUnlockedDeviceRequired()` (API 28+).
- **Evidence:** Keys generated with `setUnlockedDeviceRequired(true)` throw `UserNotAuthenticatedException` if accessed while the device is locked.
