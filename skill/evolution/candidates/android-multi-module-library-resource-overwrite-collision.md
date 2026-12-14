# Multi-module library resource overwrite collision
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Multi-module library resource overwrite collision]**: - **Multi-module library resource overwrite collision**: Omitting `resourcePrefix` in library modules lets generic names (`ic_logo`, `title`) silently overwrite or be overwritten by the app module; enforce `android { resourcePrefix = "lib_..." }` in library `build.gradle.kts`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
