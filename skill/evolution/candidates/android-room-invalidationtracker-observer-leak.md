# Room InvalidationTracker Observer Table Leak

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md

- **Rule:** * **[Room InvalidationTracker Observer Table Leak]**: Calling RoomDatabase.invalidationTracker.addObserver() without removing the observer on component lifecycle destruction -> Remove invalidation observers explicitly using 

emoveObserver() to prevent memory leaks and redundant database trigger invalidation callbacks.

- **Source Context:** Generic Android Room database invalidation tracker audit

- **Evidence:** Un-removed table invalidation observers hold strong references to host components, causing main thread UI lag on database write operations.