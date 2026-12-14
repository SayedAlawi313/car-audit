# WebView.setGeolocationEnabled(true) Silently Denied Without WebChromeClient

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Override `WebChromeClient.onGeolocationPermissionsShowPrompt()` and verify app location permissions whenever enabling `webSettings.setGeolocationEnabled(true)`.
- **Source Context:** Android `WebChromeClient.onGeolocationPermissionsShowPrompt()` (API 5+).
- **Evidence:** Enabling `setGeolocationEnabled(true)` without overriding `onGeolocationPermissionsShowPrompt()` causes all HTML5 Geolocation requests in `WebView` to be silently denied.
