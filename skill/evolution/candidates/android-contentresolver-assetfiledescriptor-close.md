# ContentResolver.openAssetFileDescriptor() Not Closed Leaking Kernel FDs

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Always close `AssetFileDescriptor` returned by `ContentResolver.openAssetFileDescriptor()` using `.use {}` in Kotlin or `close()` in a `finally` block.
- **Source Context:** Android `ContentResolver.openAssetFileDescriptor()` (all Android API levels).
- **Evidence:** Leaving `AssetFileDescriptor` open leaks kernel file descriptors, eventually causing `EMFILE` (`Too many open files`) failures.
