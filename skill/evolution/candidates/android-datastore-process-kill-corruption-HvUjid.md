# Datastore Preferences Corruption On Synchronous Write Interruption
- **Target:** $target
- **Rule:** * **[Datastore Preferences Corruption On Synchronous Write Interruption]**: Using PreferencesDataStore without proper initialization or lifecycle boundary checks causes runtime instability, state desynchronization, or unhandled exceptions under concurrent operations. -> Ensure strict lifecycle-aware initialization, transactional bounds checking, and defensive fallback handling.
- **Source Context:** Generic Android PreferencesDataStore runtime audit
- **Evidence:** Calling runBlocking on dataStore.edit during application termination corrupts atomic file state due to incomplete file rename.
