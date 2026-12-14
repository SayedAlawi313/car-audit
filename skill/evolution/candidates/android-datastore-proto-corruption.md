# Proto DataStore CorruptionHandler
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Proto DataStore]**: Malformed file crashes app on read -> Provide ReplaceFileCorruptionHandler to recreate file on InvalidProtocolBufferException
- **Source Context:** Generic Android Proto DataStore
- **Evidence:** androidx.datastore.core.CorruptionException: Cannot read proto
