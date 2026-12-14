# Direct Boot UserManager isUserUnlocked Credential-Encrypted Storage Crash
- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[Direct Boot UserManager isUserUnlocked Credential-Encrypted Storage Crash]**: Accessing default credential-encrypted `SharedPreferences` or Room databases inside a `directBootAware` `BroadcastReceiver`/`Service` before `UserManager.isUserUnlocked()` is `true` throws `IllegalStateException` -> Check `userManager.isUserUnlocked` (API 24+) before reading credential-encrypted storage, use `createDeviceProtectedStorageContext()` for Direct Boot data, and listen for `Intent.ACTION_USER_UNLOCKED`.
- **Source Context:** Generic Android Direct Boot storage audit
- **Evidence:** `IllegalStateException: SharedPreferences in credential encrypted storage are not available until after user is unlocked` on `LOCKED_BOOT_COMPLETED`.
