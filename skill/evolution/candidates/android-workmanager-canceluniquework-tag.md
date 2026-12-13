# WorkManager cancelAllWorkByTag() Cancelling Unrelated Features

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Use `WorkManager.cancelUniqueWork(uniqueName)` (or feature-namespaced tags) instead of `cancelAllWorkByTag()` with generic tags like `"sync"`.
- **Source Context:** AndroidX WorkManager `cancelUniqueWork()` (all Android API levels).
- **Evidence:** Calling `cancelAllWorkByTag()` with a generic tag cancels all work sharing that tag across unrelated features.
