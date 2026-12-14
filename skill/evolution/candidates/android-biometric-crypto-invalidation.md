# BiometricPrompt CryptoObject Permanent Invalidation
- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** * **[BiometricPrompt KeyPermanentlyInvalidatedException]**: Accessing encrypted Cipher objects via BiometricPrompt.CryptoObject after biometric enrollment changes (e.g. new fingerprint added) throws KeyPermanentlyInvalidatedException. -> Catch KeyPermanentlyInvalidatedException during Keystore cipher initialization, delete the invalidated key, and force a secure key re-enrollment flow.
- **Source Context:** Android Keystore cryptographic security and BiometricPrompt authentication lifecycle
- **Evidence:** Unhandled KeyPermanentlyInvalidatedException crashing biometric prompt callback execution
