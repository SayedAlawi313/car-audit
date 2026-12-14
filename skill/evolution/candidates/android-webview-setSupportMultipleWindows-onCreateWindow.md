# WebSettings.setSupportMultipleWindows(true) Breaking Links Without onCreateWindow()

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Override `WebChromeClient.onCreateWindow()` whenever enabling `webSettings.setSupportMultipleWindows(true)` on `WebView`.
- **Source Context:** Android `WebChromeClient.onCreateWindow()` (all Android API levels).
- **Evidence:** Enabling `setSupportMultipleWindows(true)` without overriding `onCreateWindow()` causes all `target="_blank"` and `window.open()` links in `WebView` to silently fail.
