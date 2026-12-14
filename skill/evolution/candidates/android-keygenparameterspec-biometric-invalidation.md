# KeyGenParameterSpec Biometric Enrollment Invalidation Crash
- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[KeyGenParameterSpec Biometric Enrollment Invalidation Crash]**: Generating an Android Keystore key with `KeyGenParameterSpec.Builder.setInvalidatedByBiometricEnrollment(true)` (default `true` on API 24+) without catching `KeyPermanentlyInvalidatedException` when initializing `Cipher` causes crashes whenever the user enrolls a new fingerprint or face -> Catch `KeyPermanentlyInvalidatedException`, delete the invalidated key alias, and prompt the user to re-authenticate and re-enroll biometric credentials.
- **Source Context:** Generic Android Keystore biometric-key invalidation audit
- **Evidence:** `KeyPermanentlyInvalidatedException` thrown by `Cipher.init()` after a new biometric is enrolled on the device.
