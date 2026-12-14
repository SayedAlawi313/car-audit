# Gradle `api` Transitive Recompilation Cascade
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Gradle `api` Transitive Recompilation Cascade]**: Using `api(...)` instead of `implementation(...)` across internal feature modules leaks ABI boundaries and forces full downstream recompilation on minor internal changes -> Default to `implementation(...)` and reserve `api(...)` strictly for contract modules.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
