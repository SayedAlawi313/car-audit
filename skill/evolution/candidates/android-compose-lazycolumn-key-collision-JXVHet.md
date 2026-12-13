# Compose LazyColumn Key Collision Causing Item Animation Corruption
- **Target:** $target
- **Rule:** * **[Compose LazyColumn Key Collision Causing Item Animation Corruption]**: Using LazyColumn without proper initialization or lifecycle boundary checks causes runtime instability, state desynchronization, or unhandled exceptions under concurrent operations. -> Ensure strict lifecycle-aware initialization, transactional bounds checking, and defensive fallback handling.
- **Source Context:** Generic Android LazyColumn runtime audit
- **Evidence:** Providing non-unique keys in LazyColumn items block causes visual item state mixing during list reordering and deletion animations.
