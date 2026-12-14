# WebView WebAuthn / Passkey Silent Failure
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebView WebAuthn / Passkey Silent Failure]**: Loading WebAuthn/Passkey flows inside `WebView` without Digital Asset Links (`assetlinks.json`) and `WebSettingsCompat.setSupportWebAuthn(settings, true)` causes `navigator.credentials.get()` to silently fail -> Configure `assetlinks.json` and enable `setSupportWebAuthn`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
