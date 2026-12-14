# Compose Compiler Metrics Build Gate
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose Compiler Metrics Build Gate]**: Unconditionally setting `reportsDestination` and `metricsDestination` in `composeCompiler` slows builds and bloats CI artifacts; gate compiler reports behind an on-demand Gradle property.
- **Source Context:** Generic Android Compose Gradle build optimization (PR #99)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
