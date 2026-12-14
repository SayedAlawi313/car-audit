# WebViewClient.onSafeBrowsingHit() Calling proceed() Bypassing Malware Protection

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Never call `callback.proceed(true)` inside `WebViewClient.onSafeBrowsingHit()`; use `callback.backToSafety(true)` or `callback.showInterstitial(true)` to preserve Safe Browsing protection.
- **Source Context:** Android `WebViewClient.onSafeBrowsingHit()` (API 27+).
- **Evidence:** Calling `proceed(true)` in `onSafeBrowsingHit()` silently bypasses Google Safe Browsing warnings for known malicious or phishing URLs.
