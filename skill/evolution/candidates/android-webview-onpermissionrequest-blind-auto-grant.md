# WebView `onPermissionRequest` Blind Auto-Grant
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebView `onPermissionRequest` Blind Auto-Grant]**: Calling `request.grant(request.resources)` unconditionally in `WebChromeClient.onPermissionRequest()` lets third-party iframes/ads hijack camera, mic, or geolocation -> Validate `request.origin` against an allowlist and require explicit native user consent.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
