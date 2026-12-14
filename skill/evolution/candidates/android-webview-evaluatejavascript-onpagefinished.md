# WebView.evaluateJavascript() Called Before onPageFinished()

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Wait for `WebViewClient.onPageFinished()` (or a page-ready bridge signal) before calling `webView.evaluateJavascript()` after `loadUrl()`.
- **Source Context:** Android `WebView.evaluateJavascript()` (API 19+).
- **Evidence:** Calling `evaluateJavascript()` immediately after `loadUrl()` before `onPageFinished()` executes against the previous or blank document and is discarded when the new page loads.
