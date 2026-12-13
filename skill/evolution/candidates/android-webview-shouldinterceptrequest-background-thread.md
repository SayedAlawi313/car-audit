# WebView shouldInterceptRequest Background-Thread WebView Access Crash

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Never call methods on the `WebView` instance inside `WebViewClient.shouldInterceptRequest(WebView, WebResourceRequest)`; read only from the `WebResourceRequest` parameter or thread-safe state.
- **Source Context:** Android `WebViewClient.shouldInterceptRequest` on API 21+ (`WebResourceRequest`).
- **Evidence:** `shouldInterceptRequest` is invoked on a background renderer/network thread rather than the main thread, so accessing `WebView` methods (such as `getUrl()`, `getSettings()`, or `evaluateJavascript()`) throws `RuntimeException: A WebView method was called on thread '...'`.
