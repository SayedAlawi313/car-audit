# Keystore Biometric Authentication Timeout
- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[Keystore Biometric Authentication Timeout]**: Keys generated with `setUserAuthenticationRequired(true)` and a non-zero `setUserAuthenticationValidityDurationSeconds()` on Android 9 (API 28) can become permanently locked if the device has no secure lock screen set, or if biometric hardware fails silently -> Wrap `Cipher.init` in a try-catch for `UserNotAuthenticatedException` and gracefully fallback to prompting the user or re-authenticating.
- **Source Context:** Generic Android Keystore Security audit
- **Evidence:** `android.security.keystore.UserNotAuthenticatedException: User not authenticated` thrown after the validity duration expires without a valid fallback mechanism.
