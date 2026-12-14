# Compose LazyColumn Duplicate Item Key Collision
- **Target:** $(System.Collections.Hashtable.Target)
- **Rule:** * **[LazyColumn Duplicate Item Key Collision]**: Providing non-unique keys in LazyColumn items block causes UI recomposition state corruption, incorrect scroll position jumps, and runtime IllegalArgumentException. -> Ensure all item keys supplied to LazyColumn are globally unique stable identifiers.
- **Source Context:** Jetpack Compose LazyColumn keys
- **Evidence:** Runtime exception and validation trace for android-compose-lazycolumn-key-collision
