# Custom View Accessibility Delegate State Desynchronization
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[Custom View Accessibility Delegate State Desynchronization]**: Using AccessibilityDelegateCompat without proper initialization or lifecycle boundary checks causes runtime instability, state desynchronization, or unhandled exceptions under concurrent operations. -> Ensure strict lifecycle-aware initialization, transactional bounds checking, and defensive fallback handling.
- **Source Context:** Generic Android AccessibilityDelegateCompat runtime audit
- **Evidence:** Failing to update AccessibilityNodeInfo collection item bounds during custom layout recycling causes screen reader navigation traps.
