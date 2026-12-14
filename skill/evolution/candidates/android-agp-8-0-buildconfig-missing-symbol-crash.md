# AGP 8.0+ `BuildConfig` missing symbol crash
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[AGP 8.0+ `BuildConfig` missing symbol crash]**: - **AGP 8.0+ `BuildConfig` missing symbol crash**: Upgrading to AGP 8.0+ disables `BuildConfig` generation by default (`buildConfig=false`), breaking `BuildConfig.DEBUG` or `buildConfigField` references; enable `buildConfig = true` only in modules that require it.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
