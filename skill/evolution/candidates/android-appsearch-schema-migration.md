# AppSearch Schema Migration Without Migrator
- **Target:** `skill/playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[AppSearch Schema Migration Without Migrator]**: Changing an `AppSearch` document schema without a `Migrator` throws `AppSearchException(RESULT_INVALID_SCHEMA)` on `setSchemaAsync()`, while `setForceOverride(true)` wipes indexed docs; increment schema version and register a `Migrator`.
- **Source Context:** Generic Android AppSearch schema evolution (PR #124)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
