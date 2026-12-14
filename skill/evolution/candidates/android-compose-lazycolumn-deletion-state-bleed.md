# Compose `LazyColumn` deletion state bleed
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose `LazyColumn` deletion state bleed]**: - **Compose `LazyColumn` deletion state bleed**: Using `SwipeToDismissBox` or `AnimatedVisibility` inside `LazyColumn` without `key = { it.id }` reuses stale `remember` state on remaining items after deletion; always supply unique `key = { it.id }` in `items()`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
