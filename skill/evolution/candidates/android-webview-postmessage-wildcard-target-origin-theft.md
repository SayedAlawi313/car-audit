# WebView `postMessage` Wildcard Target Origin Theft
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebView `postMessage` Wildcard Target Origin Theft]**: Sending tokens via `WebMessagePort.postMessage` with `"*"` targetOrigin lets redirected/compromised pages intercept sensitive payloads -> Specify an exact HTTPS `Uri.parse("https://trusted.example.com")` targetOrigin.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
