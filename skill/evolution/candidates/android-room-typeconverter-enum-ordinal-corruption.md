# Room `TypeConverter` enum `ordinal` corruption
- **Target:** `skill/playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[Room `TypeConverter` enum `ordinal` corruption]**: - **Room `TypeConverter` enum `ordinal` corruption**: Persisting Kotlin `Enum.ordinal` integers in a `@TypeConverter` silently corrupts existing rows if enum values are reordered or inserted; always persist explicit `Enum.name` strings.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
