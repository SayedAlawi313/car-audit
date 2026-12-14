# WorkManager Data.MAX_DATA_BYTES (10KB) Serialization Crash

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Never pass payloads exceeding `Data.MAX_DATA_BYTES` (10,240 bytes) to WorkManager `setInputData()` or `ListenableWorker.Result.success(data)`; pass lightweight IDs or file URIs instead.
- **Source Context:** AndroidX WorkManager `Data` serialization (all Android API levels).
- **Evidence:** Exceeding `Data.MAX_DATA_BYTES` (10,240 bytes) throws `IllegalStateException: Data cannot occupy more than 10240 bytes when serialized` at runtime.
