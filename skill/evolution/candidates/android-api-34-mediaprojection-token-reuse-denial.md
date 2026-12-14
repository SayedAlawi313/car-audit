# API 34+ `MediaProjection` Token Reuse Denial
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[API 34+ `MediaProjection` Token Reuse Denial]**: Reusing a cached `MediaProjection` consent intent token for a new capture session on Android 14+ throws `SecurityException` -> Request a fresh `createScreenCaptureIntent()` prompt for each capture session.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
