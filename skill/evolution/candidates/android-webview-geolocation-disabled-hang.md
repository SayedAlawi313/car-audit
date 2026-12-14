# WebView Geolocation Disabled Promise Hang
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebView Geolocation Disabled Promise Hang]**: Disabling geolocation via `setGeolocationEnabled(false)` causes `navigator.geolocation.getCurrentPosition()` Promises to hang indefinitely; inject a JS polyfill via `evaluateJavascript` to invoke `PositionError.PERMISSION_DENIED`.
- **Source Context:** Generic Android WebView geolocation handling (PR #96)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
