# Deprecated GET_SIGNATURES Failing on APK Key Rotation (Use GET_SIGNING_CERTIFICATES)

- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[Deprecated GET_SIGNATURES Failing on APK Key Rotation (Use GET_SIGNING_CERTIFICATES)]**: Using deprecated `PackageManager.GET_SIGNATURES` on Android 9+ (API 28+) ignores APK Signature Scheme v3 key rotation and can fail certificate verification -> Use `PackageManager.GET_SIGNING_CERTIFICATES` with `packageInfo.signingInfo` (checking `hasPastSigningCertificates()` / `signingCertificateHistory` vs `apkContentsSigners`), or call `PackageManager.hasSigningCertificate()`.
- **Source Context:** Generic Android PackageManager SigningInfo security audit
- **Evidence:** Deprecated `GET_SIGNATURES` ignores APK Signature Scheme v3 key rotation on API 28+, failing signature verification
