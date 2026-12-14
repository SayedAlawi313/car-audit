# Room DAO Interface Implementation Proxy Obfuscation Failure
- **Target:** skill/playbooks/technology/software/mobile/proguard-r8-rules.md
- **Rule:** * **[Room DAO Interface Implementation Proxy Obfuscation Failure]**: Using Dao without proper initialization or lifecycle boundary checks causes runtime instability, state desynchronization, or unhandled exceptions under concurrent operations. -> Ensure strict lifecycle-aware initialization, transactional bounds checking, and defensive fallback handling.
- **Source Context:** Generic Android Dao runtime audit
- **Evidence:** Stripping generated Room implementation class names prevents SQLite query binder lookup and throws ClassNotFoundException.
