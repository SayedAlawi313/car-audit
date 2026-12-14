# KSP `Isolating` vs `Aggregating` Cache Corruption
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[KSP `Isolating` vs `Aggregating` Cache Corruption]**: Registering a multi-file aggregating KSP output with `Dependencies(aggregating = false, ...)` corrupts incremental compilation caches and causes runtime `ClassNotFoundException` or `AbstractMethodError` -> Set `Dependencies(aggregating = true, ...)` whenever a processor combines multiple input files.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
