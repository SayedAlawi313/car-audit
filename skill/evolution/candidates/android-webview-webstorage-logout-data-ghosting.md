# WebView `WebStorage` Logout Data Ghosting
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebView `WebStorage` Logout Data Ghosting]**: Clearing only `CookieManager` on logout leaves PII and auth state in `WebStorage` (LocalStorage/IndexedDB) -> Call `WebStorage.getInstance().deleteAllData()` and `webView.clearCache(true)` alongside `removeAllCookies()` on logout.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
