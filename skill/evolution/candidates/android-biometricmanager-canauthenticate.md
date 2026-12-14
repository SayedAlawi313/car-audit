# BiometricManager canAuthenticate error
- **Target:** skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** * **[canAuthenticate BIOMETRIC_ERROR_NONE_ENROLLED]**: App assumes biometric is hardware unavailable -> Handle BIOMETRIC_ERROR_NONE_ENROLLED by prompting user to enroll
- **Source Context:** Generic Android BiometricManager checking
- **Evidence:** Biometric feature is silently hidden because user hasn't enrolled fingerprints yet
