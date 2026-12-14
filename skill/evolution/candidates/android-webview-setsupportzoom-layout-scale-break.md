# WebView `setSupportZoom` Layout Scale Break
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebView `setSupportZoom` Layout Scale Break]**: - **WebView `setSupportZoom` Layout Scale Break**: Calling `webSettings.setSupportZoom(false)` causes WebView to ignore `<meta name="viewport">` and render mobile pages at desktop width (980px) -> Keep `setSupportZoom(true)` and disable pinch UI via `builtInZoomControls = false` instead.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
