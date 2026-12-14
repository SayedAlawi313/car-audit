# WebView `Content-Disposition` Path Traversal
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebView `Content-Disposition` Path Traversal]**: Passing raw `Content-Disposition` filenames or unsanitized `URLUtil.guessFileName()` output in `WebView` `DownloadListener` allows `../` path traversal -> Strip path separators, take only the basename, and validate `canonicalPath` stays inside the download directory.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
