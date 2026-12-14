# Compose LazyVerticalGrid Span Allocation
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose LazyVerticalGrid Span Allocation]**: Computing `GridItemSpan` dynamically inside `LazyVerticalGrid` `items(span = { ... })` with heavy lookups runs on the UI thread every scroll frame; precompute span counts in the UI state model.
- **Source Context:** Generic Android Compose LazyVerticalGrid performance (PR #115)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
