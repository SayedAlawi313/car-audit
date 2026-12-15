# Candidate: KeyguardManager Confirm Credential Intent Deprecation on API 30
Target: playbooks/technology/software/mobile/android-security-and-runtime-code.md
Rule: Invoking KeyguardManager createConfirmDeviceCredentialIntent on API 30+ without checking device security state returns null or throws ActivityNotFoundException. Use BiometricPrompt Builder setAllowedAuthenticators with DEVICE_CREDENTIAL for API 30+.
Source Context: Generic Android biometric re-authentication flow
Evidence: ActivityNotFoundException thrown when creating confirm device credential intent on API level 30+ devices lacking screen lock
