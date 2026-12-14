# KAPT incremental compilation penalty
- **Target:** `skill/playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[KAPT incremental compilation penalty]**: - **KAPT incremental compilation penalty**: Using legacy `kotlin-kapt` for Room/Hilt/Glide generates Java stubs and breaks Kotlin incremental compilation; migrate to `ksp` to restore fast incremental builds.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
