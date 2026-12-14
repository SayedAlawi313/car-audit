# DataStore runBlocking Main Thread
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[DataStore runBlocking]**: Reading DataStore synchronously via runBlocking causes ANR -> Collect Flow asynchronously or use first() in a suspend function
- **Source Context:** Generic Android Preferences DataStore read
- **Evidence:** Strict Mode policy violation: DiskReadViolation on main thread
