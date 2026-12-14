# ContentProvider bulkInsert notifyChange
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[bulkInsert Notify]**: Default implementation calls insert sequentially -> Override bulkInsert, use transaction, and call notifyChange once at the end
- **Source Context:** Generic Android ContentProvider bulk write
- **Evidence:** CursorLoader updates 50 times sequentially during bulk insert causing UI jank
