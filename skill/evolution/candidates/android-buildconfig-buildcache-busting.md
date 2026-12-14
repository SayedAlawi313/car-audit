# `BuildConfig` BuildCache busting
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[`BuildConfig` BuildCache busting]**: - **`BuildConfig` BuildCache busting**: Injecting `System.currentTimeMillis()` or absolute file paths into `buildConfigField` poisons Gradle Build Cache keys on every build; keep `BuildConfig` deterministic and inject release metadata only in CI release pipelines.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
