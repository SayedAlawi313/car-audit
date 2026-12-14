# WebView `CookieManager` ephemeral process loss
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebView `CookieManager` ephemeral process loss]**: - **WebView `CookieManager` ephemeral process loss**: Calling `CookieManager.getInstance().setCookie()` without `flush()` batches disk writes asynchronously, losing login cookies if the process is killed soon after; call `CookieManager.getInstance().flush()` immediately after setting session cookies.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
