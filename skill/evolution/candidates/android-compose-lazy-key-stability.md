# Jetpack Compose LazyCollection Key Stability & State Loss
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[LazyCollection Unstable Key Recomposition Thrashing]**: Omitting explicit `key` parameters in Jetpack Compose `LazyVerticalGrid` or `LazyColumn` items forces index-based recycling, triggering unintended item state loss, scroll position jumps, and focus reset during list mutation -> Provide stable, unique identifiers to the `key` parameter for all dynamic lazy collection items.
- **Source Context:** Jetpack Compose LazyList and LazyGrid item stability and recycling audit
- **Evidence:** Scroll position resets and expanded item state collapsing when items are inserted or removed in unkeyed lazy lists.
