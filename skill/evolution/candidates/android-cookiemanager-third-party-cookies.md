# WebView CookieManager Third-Party Cookies Disabled by Default
- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebView CookieManager Third-Party Cookies Disabled by Default]**: Embedding an OAuth, SSO, or payment widget in a `WebView` without calling `CookieManager.getInstance().setAcceptThirdPartyCookies(webView, true)` (default `false` on API 21+) silently drops cross-site session cookies -> Enable `setAcceptThirdPartyCookies(webView, true)` only on trusted `WebView` instances that require cross-origin cookies, and call `CookieManager.getInstance().flush()` after critical auth flows.
- **Source Context:** Generic Android WebView CookieManager runtime audit
- **Evidence:** Embedded SSO/checkout flows fail in `WebView` on API 21+ because third-party cookies are rejected by default.
