# BiometricPrompt Cipher Invalidation After Crypto Failure
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[BiometricPrompt Cipher Invalidation After Crypto Failure]**: Using BiometricPrompt without proper initialization or lifecycle boundary checks causes runtime instability, state desynchronization, or unhandled exceptions under concurrent operations. -> Ensure strict lifecycle-aware initialization, transactional bounds checking, and defensive fallback handling.
- **Source Context:** Generic Android BiometricPrompt runtime audit
- **Evidence:** Failure to re-initialize CryptoObject on AuthenticationResult callback error causes silent decryption failure during biometric retry.
