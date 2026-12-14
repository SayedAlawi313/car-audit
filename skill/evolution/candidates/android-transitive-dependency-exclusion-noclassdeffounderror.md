# Transitive dependency exclusion `NoClassDefFoundError`
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Transitive dependency exclusion `NoClassDefFoundError`]**: - **Transitive dependency exclusion `NoClassDefFoundError`**: Blindly calling `exclude(...)` in `build.gradle.kts` strips transitive classes that 3rd-party SDKs still invoke at runtime; use `platform(...)` BOMs or `constraints { }` for version alignment instead.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
