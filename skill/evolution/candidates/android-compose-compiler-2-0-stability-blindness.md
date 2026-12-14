# Compose Compiler 2.0 stability blindness
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose Compiler 2.0 stability blindness]**: - **Compose Compiler 2.0 stability blindness**: Migrating to Kotlin 2.0 `composeCompiler` without a `stabilityConfigurationFile` treats external types (`java.time.*`, `kotlinx.collections.immutable.*`) as unstable and disables skipping; configure `stabilityConfigurationFile` in `composeCompiler { }`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
