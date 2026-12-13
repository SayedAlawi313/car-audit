# Compose rememberSaveable Parcelable Bundle Size Limit Exceeded
- **Target:** $target
- **Rule:** * **[Compose rememberSaveable Parcelable Bundle Size Limit Exceeded]**: Using rememberSaveable without proper initialization or lifecycle boundary checks causes runtime instability, state desynchronization, or unhandled exceptions under concurrent operations. -> Ensure strict lifecycle-aware initialization, transactional bounds checking, and defensive fallback handling.
- **Source Context:** Generic Android rememberSaveable runtime audit
- **Evidence:** Saving large lists in rememberSaveable StateHolder exceeds 1KB Binder transaction buffer limit, triggering TransactionTooLargeException.
