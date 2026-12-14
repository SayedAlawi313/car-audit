# Compose `remember { ... }` keyless stale computation
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose `remember { ... }` keyless stale computation]**: - **Compose `remember { ... }` keyless stale computation**: Calling `remember { compute(userId) }` without passing `userId` as a key returns the stale initial value when `userId` changes; pass all dynamic dependencies as keys (`remember(userId) { ... }`).
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
