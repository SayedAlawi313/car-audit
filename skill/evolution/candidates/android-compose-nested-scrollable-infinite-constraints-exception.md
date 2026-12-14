# Compose nested scrollable infinite constraints exception
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose nested scrollable infinite constraints exception]**: - **Compose nested scrollable infinite constraints exception**: Nesting a `LazyColumn` inside a `Column(Modifier.verticalScroll(...))` without a bounded height throws `IllegalStateException` (infinity maximum height constraints); avoid nesting same-axis scrollables or set `Modifier.height(...)` / `heightIn(max = ...)`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
