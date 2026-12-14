# BiometricPrompt CancelSignal Error
- **Target:** skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** * **[Biometric CancelSignal]**: Cancelling triggers onError with ERROR_CANCELED -> Handle ERROR_CANCELED gracefully without showing error UI
- **Source Context:** Generic Android BiometricPrompt auth
- **Evidence:** User sees 'Authentication Failed' dialog immediately after pressing 'Cancel'
