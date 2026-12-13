# Compose derivedStateOf Without remember or With Snapshot Key

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose derivedStateOf Without remember or With Snapshot Key]**: Calling `derivedStateOf { ... }` without wrapping it in `remember { ... }` allocates a new derived state object on every recomposition, while passing the read snapshot state as a `remember(key)` parameter defeats threshold filtering and triggers redundant recompositions -> Always wrap `derivedStateOf` in a keyless `remember { derivedStateOf { ... } }` so Compose tracks internal state reads automatically and only recomposes downstream consumers when the derived output changes.
- **Source Context:** Generic Android Jetpack Compose derivedStateOf runtime audit
- **Evidence:** Unremembered `derivedStateOf` reallocates on every recomposition and `remember(key) { derivedStateOf { ... } }` bypasses Compose's derived-state threshold filtering
