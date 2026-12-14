# WebView.clearCache(true) Not Clearing CookieManager Cookies

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Call `CookieManager.getInstance().removeAllCookies(null)` and `flush()` in addition to `webView.clearCache(true)` during logout or session-reset flows.
- **Source Context:** Android `android.webkit.WebView` and `android.webkit.CookieManager` (API 21+).
- **Evidence:** `webView.clearCache(true)` only clears HTTP disk and memory caches and leaves session and persistent authentication cookies intact in `CookieManager`.
