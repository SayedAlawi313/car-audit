# WebView `CookieManager.setAcceptCookie(false)` Race Condition
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebView `CookieManager.setAcceptCookie(false)` Race Condition]**: Calling `setAcceptCookie(false)` before loading an untrusted URL only blocks new cookies while leaving pre-existing session cookies readable -> Call `removeAllCookies(null)` and `flush()` before `setAcceptCookie(false)`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
