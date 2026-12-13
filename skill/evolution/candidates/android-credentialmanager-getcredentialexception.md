# CredentialManager Uncaught GetCredentialException on User Dismissal

- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[CredentialManager Uncaught GetCredentialException on User Dismissal]**: Calling `credentialManager.getCredential(context, request)` without catching `GetCredentialException` (including `GetCredentialCancellationException` when the user dismisses the bottom sheet) crashes the sign-in coroutine -> Wrap `getCredential()` in `try { ... } catch (e: GetCredentialException)` and pass an `Activity` context (not `Application` context) so the system credential picker UI can attach properly.
- **Source Context:** Generic Android CredentialManager runtime audit
- **Evidence:** Uncaught `GetCredentialException` / `GetCredentialCancellationException` on sheet dismissal or passing `Application` context crashes `CredentialManager.getCredential()`
