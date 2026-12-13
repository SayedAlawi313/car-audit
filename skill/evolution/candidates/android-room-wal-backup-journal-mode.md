# Room WAL Auxiliary Files Missing During Naive Database Backup

- **Target:** `playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[Room WAL Auxiliary Files Missing During Naive Database Backup]**: Room enables `WRITE_AHEAD_LOGGING` (`JournalMode.WRITE_AHEAD_LOGGING`) by default on API 16+ non-low-RAM devices, so copying only the primary `.db` file without checkpointing or including `-wal` and `-shm` auxiliary files produces a corrupt or stale backup -> Either checkpoint/close the database before copying, or configure `.setJournalMode(RoomDatabase.JournalMode.TRUNCATE)` when single-file database portability is required.
- **Source Context:** Generic Android Room JournalMode runtime audit
- **Evidence:** Copying only the primary `.db` file under default `JournalMode.WRITE_AHEAD_LOGGING` omits uncommitted `-wal`/`-shm` pages, producing stale or corrupt backups
