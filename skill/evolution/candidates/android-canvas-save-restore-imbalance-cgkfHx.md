# Canvas Save and Restore Imbalance in Custom ViewGroup
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[Canvas Save and Restore Imbalance in Custom ViewGroup]**: Using Canvas without proper initialization or lifecycle boundary checks causes runtime instability, state desynchronization, or unhandled exceptions under concurrent operations. -> Ensure strict lifecycle-aware initialization, transactional bounds checking, and defensive fallback handling.
- **Source Context:** Generic Android Canvas runtime audit
- **Evidence:** Unbalanced save() and restore() calls across onDraw dispatch corrupt matrix transformation state for sibling child views.
