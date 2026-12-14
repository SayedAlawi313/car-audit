# Paging 3 `LAUNCH_INITIAL_REFRESH` cold-start wipe
- **Target:** `skill/playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[Paging 3 `LAUNCH_INITIAL_REFRESH` cold-start wipe]**: - **Paging 3 `LAUNCH_INITIAL_REFRESH` cold-start wipe**: Returning `InitializeAction.LAUNCH_INITIAL_REFRESH` unconditionally in `RemoteMediator.initialize()` discards fresh Room caches on every cold start; check cache staleness and return `SKIP_INITIAL_REFRESH` when valid.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
