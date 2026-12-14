# StorageManager getAllocatableBytes Before Large Cache Writes
- **Target:** `playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[StorageManager getAllocatableBytes Before Large Cache Writes]**: Checking `StatFs.getAvailableBytes()` alone before writing large offline media or model files ignores purgeable OS cache space and triggers premature out-of-space errors on Android 8.0+ (API 26+) -> Query `StorageManager.getAllocatableBytes(uuid)` and call `StorageManager.allocateBytes(uuid, bytes)` (API 26+) so the system can clear cached files from other apps if needed.
- **Source Context:** Generic Android StorageManager disk-allocation audit
- **Evidence:** Offline download fails with insufficient-space error despite purgeable cache space available via `StorageManager.allocateBytes()`.
