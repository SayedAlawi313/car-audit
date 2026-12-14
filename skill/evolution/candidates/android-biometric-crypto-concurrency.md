# BiometricPrompt CryptoObject Concurrency & Cancellation Re-entrancy
- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[BiometricPrompt CryptoObject Concurrency Race]**: Calling `BiometricPrompt.authenticate(CryptoObject)` concurrently while a previous authentication session is pending cancellation triggers `IllegalStateException` or silent decryption failures on API 30+ due to hardware keystore session locking -> Enforce strict state gating and mutual exclusion around `BiometricPrompt` invocation and cancellation callbacks.
- **Source Context:** Android Jetpack Biometric androidx.biometric.BiometricPrompt cryptographic invocation audit
- **Evidence:** Unhandled `IllegalStateException: Can't start authentication while another operation is active` on rapid double-tap of authentication trigger buttons.
