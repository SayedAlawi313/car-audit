# BiometricPrompt CryptoObject Mutual Exclusion with DEVICE_CREDENTIAL

- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[BiometricPrompt CryptoObject Mutual Exclusion with DEVICE_CREDENTIAL]**: Calling `biometricPrompt.authenticate(promptInfo, cryptoObject)` when `PromptInfo` includes `DEVICE_CREDENTIAL` in `setAllowedAuthenticators()` (e.g., `BIOMETRIC_STRONG | DEVICE_CREDENTIAL`), or calling `setNegativeButtonText()` alongside `DEVICE_CREDENTIAL`, throws `IllegalArgumentException` at runtime -> Use `BIOMETRIC_STRONG` alone (with `setNegativeButtonText()`) when passing a `CryptoObject`, or omit `CryptoObject` and `setNegativeButtonText()` when allowing `DEVICE_CREDENTIAL` fallback.
- **Source Context:** Generic Android BiometricPrompt runtime audit
- **Evidence:** Passing `CryptoObject` or `setNegativeButtonText()` with `DEVICE_CREDENTIAL` in `PromptInfo.Builder.setAllowedAuthenticators()` throws `IllegalArgumentException` at runtime
