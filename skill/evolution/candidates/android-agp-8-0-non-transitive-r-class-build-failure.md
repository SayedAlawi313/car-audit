# AGP 8.0+ non-transitive `R` class build failure
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[AGP 8.0+ non-transitive `R` class build failure]**: - **AGP 8.0+ non-transitive `R` class build failure**: Upgrading to AGP 8.0+ enables `android.nonTransitiveRClass=true` by default, breaking child modules that reference dependency resources via local `R`; qualify external resources with their originating package name (e.g., `com.core.module.R.string.*`).
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
