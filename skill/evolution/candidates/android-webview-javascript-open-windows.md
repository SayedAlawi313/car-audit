# WebSettings.setJavaScriptCanOpenWindowsAutomatically(true) Allowing Unprompted Popups

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Keep `webSettings.javaScriptCanOpenWindowsAutomatically = false` on `WebView` unless unprompted `window.open()` popups are explicitly required.
- **Source Context:** Android `WebSettings.setJavaScriptCanOpenWindowsAutomatically()` (API 1+).
- **Evidence:** Enabling `setJavaScriptCanOpenWindowsAutomatically(true)` allows web pages to open popups via `window.open()` without a user gesture, enabling ad or phishing abuse.
