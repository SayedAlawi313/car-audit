# Room `fallbackToDestructiveMigration` production data wipe
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[Room `fallbackToDestructiveMigration` production data wipe]**: - **Room `fallbackToDestructiveMigration` production data wipe**: Shipping `fallbackToDestructiveMigration()` in production silently deletes the entire SQLite database on any schema version bump; write explicit `Migration(v1, v2)` paths or `@AutoMigration` specs.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
