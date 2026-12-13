# KeyStore KeyPermanentlyInvalidatedException On Biometric Enrollment Change
- **Target:** $target
- **Rule:** * **[KeyStore KeyPermanentlyInvalidatedException On Biometric Enrollment Change]**: Using KeyPermanentlyInvalidatedException without proper initialization or lifecycle boundary checks causes runtime instability, state desynchronization, or unhandled exceptions under concurrent operations. -> Ensure strict lifecycle-aware initialization, transactional bounds checking, and defensive fallback handling.
- **Source Context:** Generic Android KeyPermanentlyInvalidatedException runtime audit
- **Evidence:** Adding or removing device screen lock fingerprints invalidates keys requiring AUTH_BIOMETRIC_VALID_SINCE_RESET.
