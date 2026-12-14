# Hilt EntryPoint Interface Method Shrinking in Release Builds
- **Target:** skill/playbooks/technology/software/mobile/proguard-r8-rules.md
- **Rule:** * **[Hilt EntryPoint Interface Method Shrinking in Release Builds]**: Using EntryPoint without proper initialization or lifecycle boundary checks causes runtime instability, state desynchronization, or unhandled exceptions under concurrent operations. -> Ensure strict lifecycle-aware initialization, transactional bounds checking, and defensive fallback handling.
- **Source Context:** Generic Android EntryPoint runtime audit
- **Evidence:** R8 removes custom @EntryPoint interface methods not explicitly referenced by field injection graphs, failing dependency resolution.
