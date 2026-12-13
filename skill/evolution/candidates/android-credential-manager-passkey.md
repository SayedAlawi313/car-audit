# Credential Manager Passkey Exception Handling
- **Target:** $(System.Collections.Hashtable.Target)
- **Rule:** * **[Credential Manager Passkey Cancellation]**: Initiating GetCredentialRequest without handling GetCredentialCancellationException or NoCredentialException causes unhandled coroutine cancellation. -> Wrap CredentialManager.getCredential calls in try-catch blocks handling GetCredentialException and GetCredentialCancellationException explicitly.
- **Source Context:** Credential Manager API
- **Evidence:** Runtime exception and validation trace for android-credential-manager-passkey
