# DataStore Corruption on Generic Serialization
- **Target:** `skill/playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[DataStore Corruption on Generic Serialization]**: Serializing polymorphic or generic types in Jetpack DataStore without an explicit, strict schema can lead to CorruptionException on app updates -> Use Protocol Buffers (Proto DataStore) with strict .proto definitions instead of loose JSON generic serialization for complex types.
- **Source Context:** Generic Android runtime and UI audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-3)
