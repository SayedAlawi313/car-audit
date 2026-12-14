# Kotlin Coroutines Flow Collection State Machine Stripping
- **Target:** skill/playbooks/technology/software/mobile/proguard-r8-rules.md
- **Rule:** * **[Kotlin Coroutines Flow Collection State Machine Stripping]**: Using StateFlow without proper initialization or lifecycle boundary checks causes runtime instability, state desynchronization, or unhandled exceptions under concurrent operations. -> Ensure strict lifecycle-aware initialization, transactional bounds checking, and defensive fallback handling.
- **Source Context:** Generic Android StateFlow runtime audit
- **Evidence:** Unpreserved FlowCollector suspend lambda implementations in R8 full mode cause AbstractMethodError during state emission.
