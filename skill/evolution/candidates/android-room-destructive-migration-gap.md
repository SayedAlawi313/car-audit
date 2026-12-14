# Room Fallback to Destructive Migration Gap
- **Target:** `playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[Room Fallback to Destructive Migration Gap]**: Using `fallbackToDestructiveMigrationFrom(int...)` drops all data if a user upgrades from an unspecified version, or if multiple chained migrations fail at a specific step -> Always provide a comprehensive migration path or use the blanket `fallbackToDestructiveMigration()` if data loss is acceptable across all versions.
- **Source Context:** Generic Android Room Database audit
- **Evidence:** `java.lang.IllegalStateException: A migration from [x] to [y] was required but not found` despite `fallbackToDestructiveMigrationFrom` being defined for other versions.
