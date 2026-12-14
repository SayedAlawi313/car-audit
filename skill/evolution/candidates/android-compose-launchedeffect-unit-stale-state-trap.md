# Compose `LaunchedEffect(Unit)` stale state trap
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose `LaunchedEffect(Unit)` stale state trap]**: - **Compose `LaunchedEffect(Unit)` stale state trap**: Passing `Unit` or `true` to `LaunchedEffect` when internal dependencies (e.g., `userId`) can change prevents the effect from restarting and freezes stale UI; pass dynamic keys (`LaunchedEffect(userId)`).
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
