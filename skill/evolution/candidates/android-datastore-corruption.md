# DataStore Concurrent Write File Corruption
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[DataStore Concurrent Write Corruption]**: Accessing the same DataStore file instance across multiple process boundaries or uncoordinated singletons throws IOException and corruption exceptions. -> Ensure single-process singleton instance for PreferenceDataStoreFactory / DataStore.
- **Source Context:** Jetpack DataStore corruption
- **Evidence:** Runtime exception and validation trace for android-datastore-corruption
