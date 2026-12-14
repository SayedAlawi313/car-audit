# AppSearch SetSchemaRequest Force Override Data Loss
- **Target:** `playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[AppSearch SetSchemaRequest Force Override Data Loss]**: Calling `SetSchemaRequest.Builder.setForceOverride(true)` unconditionally on `AppSearchSession.setSchemaAsync()` when performing incompatible schema changes (such as removing a document type or changing property cardinality) silently deletes all indexed documents of the affected types -> Implement a `Migrator` via `SetSchemaRequest.Builder.setMigrator()` to transform existing documents between schema versions, and reserve `setForceOverride(true)` for explicit cache resets.
- **Source Context:** Generic Android Jetpack AppSearch schema migration audit
- **Evidence:** `AppSearchSession.setSchemaAsync()` with `setForceOverride(true)` drops incompatible document types without invoking a `Migrator`, resulting in empty search queries after app upgrade.
