# APK Signature Scheme v2/v3 Disablement Tampering
- **Target:** `skill/playbooks/technology/software/mobile/proguard-r8-rules.md`
- **Rule:** * **[APK Signature Scheme v2/v3 Disablement Tampering]**: Setting `v2SigningEnabled = false` or `v3SigningEnabled = false` falls back to v1 JAR signing, exposing APKs to Janus DEX-injection and zip-metadata tampering -> Keep v2/v3/v4 signing enabled.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
