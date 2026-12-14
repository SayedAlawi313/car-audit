# WebView Global Third-Party Cookie CSRF Trap
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebView Global Third-Party Cookie CSRF Trap]**: Calling `CookieManager.setAcceptThirdPartyCookies(webView, true)` globally enables cross-site tracking and CSRF -> Keep it `false` by default or scope it strictly to temporary OAuth flows.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
