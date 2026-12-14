# Compose LazyColumn Duplicate Key Crash
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose LazyColumn Duplicate Key Crash]**: Providing identical keys to `items(key = { it.id })` in a `LazyColumn` or `LazyRow` throws an `IllegalArgumentException` instead of silently updating -> Ensure data stability and uniqueness in the list passed to Lazy components, or combine the ID with the list index if IDs are not guaranteed to be unique.
- **Source Context:** Generic Android Jetpack Compose UI audit
- **Evidence:** `java.lang.IllegalArgumentException: Key X was already used. If you are using LazyColumn or Row please make sure you provide a unique key for each item.`
