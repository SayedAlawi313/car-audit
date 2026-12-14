# Compose Compiler Cross-Module Unstable Poisoning
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose Compiler Cross-Module Unstable Poisoning]**: Passing DTOs from pure Kotlin domain/data modules without the Compose compiler enabled causes Compose to treat them as unstable and skip strong-skipping optimizations -> Declare those packages in `compose-stability.conf` via `composeCompiler { stabilityConfigurationFile = ... }`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
