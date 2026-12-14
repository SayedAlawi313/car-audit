# WebView Mixed Content Active Script Injection
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebView Mixed Content Active Script Injection]**: Setting `MIXED_CONTENT_ALWAYS_ALLOW` lets MitM attackers inject HTTP scripts into HTTPS pages -> Enforce `WebSettings.MIXED_CONTENT_NEVER_ALLOW`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
