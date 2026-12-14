# Java 8 `java.time` desugaring `NoClassDefFoundError`
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Java 8 `java.time` desugaring `NoClassDefFoundError`]**: - **Java 8 `java.time` desugaring `NoClassDefFoundError`**: Using `java.time` (`LocalDate`, `Instant`) on `minSdk < 26` without `coreLibraryDesugaringEnabled = true` compiles cleanly but crashes on Android 7.x; enable `coreLibraryDesugaringEnabled = true` and add `desugar_jdk_libs`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
