# FileUriExposedException When Sharing file:// URIs Across Apps on API 24+

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Never pass `file://` URIs in an `Intent` to another app on API 24+; use `FileProvider.getUriForFile()` to generate a `content://` URI with `FLAG_GRANT_READ_URI_PERMISSION`.
- **Source Context:** Android inter-app file sharing via `Intent` (API 24+, `StrictMode.VmPolicy.detectFileUriExposure`).
- **Evidence:** Passing a `file://` URI across app boundaries on API 24+ throws `FileUriExposedException` at runtime.
