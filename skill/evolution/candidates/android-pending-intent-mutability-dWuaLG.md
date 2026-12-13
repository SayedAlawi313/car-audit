# PendingIntent Mutability Flag Missing Enforcement
- **Target:** $target
- **Rule:** * **[PendingIntent Mutability Flag Missing Enforcement]**: Using PendingIntent without proper initialization or lifecycle boundary checks causes runtime instability, state desynchronization, or unhandled exceptions under concurrent operations. -> Ensure strict lifecycle-aware initialization, transactional bounds checking, and defensive fallback handling.
- **Source Context:** Generic Android PendingIntent runtime audit
- **Evidence:** Targeting Android 14+ without FLAG_IMMUTABLE or FLAG_MUTABLE triggers security exceptions when passing broadcasts across IPC boundaries.
