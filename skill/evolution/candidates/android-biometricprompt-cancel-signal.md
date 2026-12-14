# BiometricPrompt CancelSignal Error
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Biometric CancelSignal]**: Cancelling triggers onError with ERROR_CANCELED -> Handle ERROR_CANCELED gracefully without showing error UI
- **Source Context:** Generic Android BiometricPrompt auth
- **Evidence:** User sees 'Authentication Failed' dialog immediately after pressing 'Cancel'
