# Missing Keep Rules for Retrofit Generic Interface Type Parameters Under R8
- **Target:** skill/playbooks/technology/software/mobile/proguard-r8-rules.md
- **Rule:** * **[Missing Keep Rules for Retrofit Generic Interface Type Parameters Under R8]**: Using Retrofit without proper initialization or lifecycle boundary checks causes runtime instability, state desynchronization, or unhandled exceptions under concurrent operations. -> Ensure strict lifecycle-aware initialization, transactional bounds checking, and defensive fallback handling.
- **Source Context:** Generic Android Retrofit runtime audit
- **Evidence:** R8 full mode obfuscation strips generic TypeToken signatures from suspending Retrofit interfaces, returning empty response bodies.
