# WebView Remote Geolocation Missing Native Grant
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebView Remote Geolocation Missing Native Grant]**: Enabling `setGeolocationEnabled(true)` without requesting `ACCESS_FINE_LOCATION` natively causes `navigator.geolocation` to hang/timeout -> Request `ACCESS_FINE_LOCATION` via `RequestPermission` before invoking `callback.invoke(...)`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
