# WebView setAllowFileAccessFromFileURLs(true) Exposing App-Private Files

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Keep `setAllowFileAccess(false)` and `setAllowFileAccessFromFileURLs(false)` on `WebSettings` and serve local app assets via `WebViewAssetLoader` instead of local file URIs.
- **Source Context:** Android `WebSettings.setAllowFileAccessFromFileURLs()` and `WebViewAssetLoader` (API 16+).
- **Evidence:** Enabling `setAllowFileAccess(true)` or `setAllowFileAccessFromFileURLs(true)` allows local file pages in `WebView` to read arbitrary app-private files.
