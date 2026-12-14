# WebView `addWebMessageListener` Origin Blindness
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebView `addWebMessageListener` Origin Blindness]**: Processing `WebMessageListener.onPostMessage` payloads without checking `sourceOrigin` allows untrusted iframes or navigated pages to invoke native actions -> Validate `sourceOrigin.host` against an explicit allowlist before acting.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
