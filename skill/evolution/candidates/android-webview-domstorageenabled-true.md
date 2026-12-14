# WebView domStorageEnabled Defaulting to false Breaking localStorage SPAs

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Explicitly set `webSettings.domStorageEnabled = true` on `WebView` instances that host modern web apps using `localStorage` or `sessionStorage`.
- **Source Context:** Android `WebSettings.setDomStorageEnabled()` (API 7+).
- **Evidence:** `WebSettings.domStorageEnabled` defaults to `false`, causing web apps that rely on `localStorage` or `sessionStorage` to fail with `SecurityError` or blank screens.
