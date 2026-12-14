# WebView Geolocation Permission Hijack
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebView Geolocation Permission Hijack]**: Calling `callback.invoke(origin, true, false)` unconditionally in `onGeolocationPermissionsShowPrompt()` leaks GPS coordinates to any domain/iframe -> Validate `origin` against an allowlist and verify native `ACCESS_FINE_LOCATION` grant first.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
