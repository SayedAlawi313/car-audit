# DataStore runBlocking Main Thread
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[DataStore runBlocking]**: Reading DataStore synchronously via runBlocking causes ANR -> Collect Flow asynchronously or use first() in a suspend function
- **Source Context:** Generic Android Preferences DataStore read
- **Evidence:** Strict Mode policy violation: DiskReadViolation on main thread
