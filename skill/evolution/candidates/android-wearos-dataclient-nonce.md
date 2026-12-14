# WearOS DataClient putDataItem Nonce
- **Target:** `skill/playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[WearOS DataClient putDataItem Nonce]**: `WearOS` `DataClient.putDataItem()` silently skips syncing if `DataMap` bytes match the previous item; include a monotonic timestamp or nonce field whenever a sync must trigger `onDataChanged()`.
- **Source Context:** Generic Android WearOS DataLayer sync (PR #131)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
