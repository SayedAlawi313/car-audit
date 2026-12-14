# Play Store 64-bit `abiFilters` rejection
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Play Store 64-bit `abiFilters` rejection]**: - **Play Store 64-bit `abiFilters` rejection**: Hardcoding `abiFilters "armeabi-v7a"` without `"arm64-v8a"` triggers automated Google Play 64-bit compliance rejection; include `"arm64-v8a"` in `abiFilters` and verify all 3rd-party native SDKs provide 64-bit binaries.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
