# WebView.clearHistory() Called Mid-Navigation Leaving Current Page in History

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Call `webView.clearHistory()` inside `WebViewClient.onPageFinished()` rather than immediately after `loadUrl()` when resetting navigation history.
- **Source Context:** Android `WebView.clearHistory()` (all Android API levels).
- **Evidence:** Calling `clearHistory()` before the new page finishes loading clears past entries but leaves the previous or in-flight page in `WebBackForwardList`.
