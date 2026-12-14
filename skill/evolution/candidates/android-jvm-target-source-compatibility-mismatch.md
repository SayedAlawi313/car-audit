# JVM target / source compatibility mismatch
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[JVM target / source compatibility mismatch]**: - **JVM target / source compatibility mismatch**: Setting mismatched `sourceCompatibility` and `kotlinOptions.jvmTarget` causes `IncompatibleClassChangeError` or CI failures across JDKs; declare `kotlin { jvmToolchain(17) }` as a single source of truth.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
