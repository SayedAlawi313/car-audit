# ViewModel SavedStateHandle Parcel Limit
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[ViewModel SavedStateHandle Parcel Limit]**: Storing large lists or bitmaps in SavedStateHandle throws TransactionTooLargeException during IPC state saving -> Only store minimal identifiers (IDs, query strings) in SavedStateHandle and re-fetch large datasets from the database or repository layer.
- **Source Context:** Generic Android runtime and UI audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-3)
