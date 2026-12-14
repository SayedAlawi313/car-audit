# InstallReferrerClient Missing endConnection Leak
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[InstallReferrerClient Missing endConnection Leak]**: Calling `InstallReferrerClient.startConnection()` without calling `endConnection()` after reading `installReferrer` or on `onInstallReferrerServiceDisconnected()` leaks the bound Play Store AIDL service connection -> Call `referrerClient.endConnection()` in `finally` / after `getInstallReferrer()` succeeds, and guard against calling `getInstallReferrer()` before `InstallReferrerResponse.OK`.
- **Source Context:** Generic Android Play Install Referrer API audit
- **Evidence:** `ServiceConnectionLeaked` logged when `InstallReferrerClient.endConnection()` is omitted after querying attribution data.
