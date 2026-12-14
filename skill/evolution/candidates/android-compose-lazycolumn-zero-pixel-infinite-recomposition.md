# Compose `LazyColumn` zero-pixel infinite recomposition
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose `LazyColumn` zero-pixel infinite recomposition]**: - **Compose `LazyColumn` zero-pixel infinite recomposition**: Placing `0.dp` height items (`Spacer(height(0.dp))` or empty `Box`) inside `LazyColumn` breaks viewport offset math and triggers infinite recomposition ANRs; omit the item conditionally (`if (...)`) or use >= `1.dp`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
