# snapshotFlow blocking
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[snapshotFlow Block]**: Heavy collection blocks the snapshot observer thread -> Offload heavy processing to a background dispatcher inside collect
- **Source Context:** Generic Android Compose SnapshotFlow
- **Evidence:** UI completely freezes when state changes rapidly due to synchronous DB writes in collect()
