# AppOpsManager checkOp deprecated
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[AppOpsManager checkOp]**: Deprecated for unsafeOpNoThrow -> Migrate to unsafeCheckOpNoThrow() to query app ops without throwing
- **Source Context:** Generic Android AppOpsManager
- **Evidence:** Compiler warning: checkOp is deprecated in API 29
