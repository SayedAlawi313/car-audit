# Room TypeConverter Runtime Null Pointer Exception on Migration
- **Target:** $target
- **Rule:** * **[Room TypeConverter Runtime Null Pointer Exception on Migration]**: Using TypeConverter without proper initialization or lifecycle boundary checks causes runtime instability, state desynchronization, or unhandled exceptions under concurrent operations. -> Ensure strict lifecycle-aware initialization, transactional bounds checking, and defensive fallback handling.
- **Source Context:** Generic Android TypeConverter runtime audit
- **Evidence:** Marking SQLite columns non-null without corresponding fallback TypeConverter handling of legacy null rows throws SQLiteConstraintException.
