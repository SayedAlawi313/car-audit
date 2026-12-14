# Compose heterogeneous `LazyColumn` thrashing
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose heterogeneous `LazyColumn` thrashing]**: - **Compose heterogeneous `LazyColumn` thrashing**: Omitting `contentType = { it.type }` in mixed-item `LazyColumn` or `LazyVerticalGrid` lists prevents node reuse across differing layouts and causes scroll jank; always pass `contentType`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
