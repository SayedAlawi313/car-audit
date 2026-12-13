# DataStore Concurrent Write File Corruption
- **Target:** $(System.Collections.Hashtable.Target)
- **Rule:** * **[DataStore Concurrent Write Corruption]**: Accessing the same DataStore file instance across multiple process boundaries or uncoordinated singletons throws IOException and corruption exceptions. -> Ensure single-process singleton instance for PreferenceDataStoreFactory / DataStore.
- **Source Context:** Jetpack DataStore corruption
- **Evidence:** Runtime exception and validation trace for android-datastore-corruption
