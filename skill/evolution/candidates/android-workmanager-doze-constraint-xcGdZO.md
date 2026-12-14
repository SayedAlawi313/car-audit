# WorkManager Custom Constraints Collision With Doze Mode
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[WorkManager Custom Constraints Collision With Doze Mode]**: Using WorkManager without proper initialization or lifecycle boundary checks causes runtime instability, state desynchronization, or unhandled exceptions under concurrent operations. -> Ensure strict lifecycle-aware initialization, transactional bounds checking, and defensive fallback handling.
- **Source Context:** Generic Android WorkManager runtime audit
- **Evidence:** Requiring unconstrained network access on expedited WorkRequests causes job deferral indefinitely under aggressive device Doze idle states.
