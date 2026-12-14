# WebView.setNetworkAvailable(false) Only Updating navigator.onLine

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Use `shouldInterceptRequest()` or `WebSettings.setBlockNetworkLoads(true)` instead of `webView.setNetworkAvailable(false)` when enforcing offline network isolation in `WebView`.
- **Source Context:** Android `WebView.setNetworkAvailable()` (API 3+).
- **Evidence:** `setNetworkAvailable(false)` only updates `navigator.onLine` in JavaScript and does not block actual network requests.
