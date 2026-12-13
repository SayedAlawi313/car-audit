# IPC Caller Verification via PackageManager.hasSigningCertificate(CERT_INPUT_SHA256)

- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[IPC Caller Verification via PackageManager.hasSigningCertificate(CERT_INPUT_SHA256)]**: Comparing `PackageManager.GET_SIGNATURES` arrays manually for IPC caller validation fails when an app rotates its signing key via APK Signature Scheme v3 -> On API 28+, verify callers (`Binder.getCallingUid()`) using `packageManager.hasSigningCertificate(uid, sha256Bytes, PackageManager.CERT_INPUT_SHA256)`, which checks the full signing certificate lineage.
- **Source Context:** Generic Android PackageManager hasSigningCertificate IPC security audit
- **Evidence:** Manual `GET_SIGNATURES` array comparison fails on APK Signature Scheme v3 key rotation unlike `hasSigningCertificate()`
