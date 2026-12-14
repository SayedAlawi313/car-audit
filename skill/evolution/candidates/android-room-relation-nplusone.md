# Room Relation N+1 Queries
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[Room Relation N+1]**: @Relation without @Transaction causes N+1 queries -> Always annotate DAO methods returning @Relation with @Transaction
- **Source Context:** Generic Android Room DAO Relationships
- **Evidence:** Database profiler shows 100+ individual queries executed for a single list fetch
