# Compose scroll state recomposition thrashing
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose scroll state recomposition thrashing]**: - **Compose scroll state recomposition thrashing**: Reading `LazyListState.firstVisibleItemIndex` or `firstVisibleItemScrollOffset` directly in composition recomposes on every scroll frame; wrap threshold checks in `remember { derivedStateOf { ... } }`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
