# LazyColumn Duplicate Keys
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[LazyColumn Duplicate Keys]**: Identical keys in Lazy items block rendering -> Ensure stable, globally unique IDs are passed to the key parameter
- **Source Context:** Generic Android Compose LazyList instantiation
- **Evidence:** java.lang.IllegalArgumentException: Key is already used. If you are using LazyColumn/Row please make sure you provide a unique key
