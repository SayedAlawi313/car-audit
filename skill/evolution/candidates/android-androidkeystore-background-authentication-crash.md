# AndroidKeyStore Background Authentication Crash
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[AndroidKeyStore Background Authentication Crash]**: Setting `setUserAuthenticationRequired(true)` without a validity duration throws `UserNotAuthenticatedException` in background `WorkManager` jobs -> Configure `setUserAuthenticationParameters(timeoutSeconds, ...)` or use a separate non-auth-bound key for background work.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
