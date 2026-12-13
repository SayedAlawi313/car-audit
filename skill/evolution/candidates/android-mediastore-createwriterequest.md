# Scoped Storage SecurityException Modifying Other Apps' Media Without MediaStore.createWriteRequest

- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[Scoped Storage SecurityException Modifying Other Apps' Media Without MediaStore.createWriteRequest]**: Attempting to overwrite or delete shared-storage media URIs owned by another app on Android 11+ (API 30+) without user consent throws `RecoverableSecurityException` / `SecurityException` -> Use `MediaStore.createWriteRequest(contentResolver, uris)` or `MediaStore.createDeleteRequest(contentResolver, uris)` to obtain a `PendingIntent` and launch it via `IntentSenderRequest` for user approval.
- **Source Context:** Generic Android Scoped Storage MediaStore API 30+ audit
- **Evidence:** Modifying or deleting other apps' shared media on API 30+ without `MediaStore.createWriteRequest()` / `createDeleteRequest()` throws `SecurityException`
