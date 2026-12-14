# WebStorage deleteAllData Without CookieManager Flush
- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebStorage deleteAllData Without CookieManager Flush]**: Calling `webView.clearCache(true)` on logout without also calling `WebStorage.getInstance().deleteAllData()`, `CookieManager.getInstance().removeAllCookies(null)`, and `CookieManager.getInstance().flush()` leaves `localStorage`, IndexedDB, and session cookies intact for the next user -> Clear `WebStorage`, `CookieManager`, and `WebViewDatabase` together on logout and call `flush()`.
- **Source Context:** Generic Android WebView logout data-sanitization audit
- **Evidence:** Subsequent `WebView` sessions retain previous user's `localStorage` tokens when `WebStorage.getInstance().deleteAllData()` is omitted.
