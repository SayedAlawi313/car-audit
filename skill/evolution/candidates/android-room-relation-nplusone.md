# Room Relation N+1 Queries
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Room Relation N+1]**: @Relation without @Transaction causes N+1 queries -> Always annotate DAO methods returning @Relation with @Transaction
- **Source Context:** Generic Android Room DAO Relationships
- **Evidence:** Database profiler shows 100+ individual queries executed for a single list fetch
