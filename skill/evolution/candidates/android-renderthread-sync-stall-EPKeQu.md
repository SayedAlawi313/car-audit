# RenderThread Synchronization Stalls With Hardware Acceleration Layers
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[RenderThread Synchronization Stalls With Hardware Acceleration Layers]**: Using HardwareRenderer without proper initialization or lifecycle boundary checks causes runtime instability, state desynchronization, or unhandled exceptions under concurrent operations. -> Ensure strict lifecycle-aware initialization, transactional bounds checking, and defensive fallback handling.
- **Source Context:** Generic Android HardwareRenderer runtime audit
- **Evidence:** Frequent view hierarchy invalidations trigger excessive RenderThread synchronization frames and drop UI rendering below 60fps.
