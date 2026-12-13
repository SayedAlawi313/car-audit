# BiometricPrompt NegativeButton Text Deprecation
- **Target:** $(System.Collections.Hashtable.Target)
- **Rule:** * **[BiometricPrompt NegativeButton Deprecation API 30]**: Using setNegativeButtonText on BiometricPrompt.PromptInfo on API 30+ throws IllegalArgumentException when device credential authentication is enabled. -> Use setAllowedAuthenticators(BIOMETRIC_STRONG | DEVICE_CREDENTIAL) instead of deprecated setNegativeButtonText when supporting device lock screen credentials.
- **Source Context:** BiometricPrompt authentication API
- **Evidence:** Runtime exception and validation trace for android-biometric-prompt-negative-button
