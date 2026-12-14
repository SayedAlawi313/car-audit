# Room Flow Duplicate Emissions
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[Room Flow Duplicates]**: Room invalidation emits for any table change, causing UI flicker -> Apply distinctUntilChanged() to Room Flow queries
- **Source Context:** Generic Android Room DAO observation
- **Evidence:** LazyColumn recomposes identically when unrelated row in the same table is updated
