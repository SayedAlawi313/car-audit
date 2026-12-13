# Room Database Multi-Instance Concurrency Deadlock
- **Target:** $(System.Collections.Hashtable.Target)
- **Rule:** * **[Room Multi-Instance Concurrency Deadlock]**: Opening multiple RoomDatabase instances concurrently against the same SQLite file without WAL mode enabled causes SQLITE_BUSY locking failures. -> Enable WAL journaling mode via RoomDatabase.Builder.setJournalMode(JournalMode.WRITE_AHEAD_LOGGING).
- **Source Context:** Room DB multi-instance concurrency
- **Evidence:** Runtime exception and validation trace for android-room-db-concurrency
