# BiometricPrompt Device Credential Fallback
- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[BiometricPrompt Device Credential Fallback]**: `BiometricPrompt` will not offer PIN/Pattern/Password fallback if `setAllowedAuthenticators` does not explicitly include `DEVICE_CREDENTIAL`, leading to authentication dead-ends for users with broken fingerprint sensors -> Include `DEVICE_CREDENTIAL` alongside `BIOMETRIC_STRONG` or `BIOMETRIC_WEAK`.
- **Source Context:** Generic Android Subsystem audit
- **Evidence:** Biometric hardware unavailable, and the prompt dismisses immediately without showing the PIN fallback option.
