# BroadcastReceiver Dynamic Registration Lifecycle Memory Leak
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[BroadcastReceiver Dynamic Registration Lifecycle Memory Leak]**: Using registerReceiver without proper initialization or lifecycle boundary checks causes runtime instability, state desynchronization, or unhandled exceptions under concurrent operations. -> Ensure strict lifecycle-aware initialization, transactional bounds checking, and defensive fallback handling.
- **Source Context:** Generic Android registerReceiver runtime audit
- **Evidence:** Registering dynamic BroadcastReceivers in Activity onCreate without matching unregister in onDestroy leaks Activity context.
