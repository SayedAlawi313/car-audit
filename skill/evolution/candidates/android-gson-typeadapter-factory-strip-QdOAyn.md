# Gson TypeAdapter Factory Reflection Stripping in Minification
- **Target:** skill/playbooks/technology/software/mobile/proguard-r8-rules.md
- **Rule:** * **[Gson TypeAdapter Factory Reflection Stripping in Minification]**: Using Gson without proper initialization or lifecycle boundary checks causes runtime instability, state desynchronization, or unhandled exceptions under concurrent operations. -> Ensure strict lifecycle-aware initialization, transactional bounds checking, and defensive fallback handling.
- **Source Context:** Generic Android Gson runtime audit
- **Evidence:** Aggressive R8 shrinking removes unregistered custom TypeAdapter constructors instantiated via reflection, throwing JsonParseException.
