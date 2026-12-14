# WebView `HttpAuthHandler` Global Credential Cache
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebView `HttpAuthHandler` Global Credential Cache]**: Calling `handler.proceed(user, pass)` in `onReceivedHttpAuthRequest()` caches credentials globally in Chromium even after app logout -> Call `WebViewDatabase.getInstance(context).clearHttpAuthUsernamePassword()` on logout.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
