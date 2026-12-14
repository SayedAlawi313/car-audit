# WebView.setDownloadListener() Failing Authenticated Downloads Without Cookies

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Forward `CookieManager.getInstance().getCookie(url)` and `userAgent` in `DownloadManager.Request` headers when handing off downloads from `WebView.setDownloadListener()`.
- **Source Context:** Android `WebView.setDownloadListener()` with `DownloadManager` (all Android API levels).
- **Evidence:** Passing a `DownloadListener` URL to `DownloadManager` without forwarding cookies and `userAgent` causes authenticated downloads to fail with HTTP 401 or 403.
