# Raw `file://` URI Exposure (`FileUriExposedException`)
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[Raw `file://` URI Exposure (`FileUriExposedException`)]**: Passing raw `file://` URIs in `Intent` extras (`EXTRA_STREAM`) on API 24+ throws `FileUriExposedException` -> Use `FileProvider.getUriForFile()` for a `content://` URI with `FLAG_GRANT_READ_URI_PERMISSION`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
