# SurfaceView Rendering Lag Due to SurfaceDestroyed Race
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[SurfaceView Rendering Lag Due to SurfaceDestroyed Race]**: Using SurfaceHolder without proper initialization or lifecycle boundary checks causes runtime instability, state desynchronization, or unhandled exceptions under concurrent operations. -> Ensure strict lifecycle-aware initialization, transactional bounds checking, and defensive fallback handling.
- **Source Context:** Generic Android SurfaceHolder runtime audit
- **Evidence:** Continuing Canvas rendering transactions after surfaceDestroyed callback triggers IllegalStateException and native crash.
