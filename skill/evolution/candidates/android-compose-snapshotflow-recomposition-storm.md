# Compose `snapshotFlow` recomposition storm
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose `snapshotFlow` recomposition storm]**: - **Compose `snapshotFlow` recomposition storm**: Observing `snapshotFlow { ... }` without `.distinctUntilChanged()` emits duplicate values across layout passes and bottlenecks downstream consumers; always chain `.distinctUntilChanged()` after `snapshotFlow`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
