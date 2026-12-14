# Room `Flow<List<T>>` table-wide invalidation storm
- **Target:** `skill/playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[Room `Flow<List<T>>` table-wide invalidation storm]**: - **Room `Flow<List<T>>` table-wide invalidation storm**: Observing a filtered Room `Flow` without `.distinctUntilChanged()` re-emits on any unrelated write to the same table and triggers redundant Compose recompositions; append `.distinctUntilChanged()` in the repository/ViewModel.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
