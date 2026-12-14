# BiometricManager canAuthenticate error
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[canAuthenticate BIOMETRIC_ERROR_NONE_ENROLLED]**: App assumes biometric is hardware unavailable -> Handle BIOMETRIC_ERROR_NONE_ENROLLED by prompting user to enroll
- **Source Context:** Generic Android BiometricManager checking
- **Evidence:** Biometric feature is silently hidden because user hasn't enrolled fingerprints yet
