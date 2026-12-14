# InstallReferrerClient endConnection Leak
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[InstallReferrerClient endConnection Leak]**: Calling `InstallReferrerClient.startConnection()` every cold start or omitting `endConnection()` in `onInstallReferrerSetupFinished()` leaks the Play Store AIDL binding; persist the referrer once and always call `endConnection()`.
- **Source Context:** Generic Android Play Install Referrer lifecycle (PR #134)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
