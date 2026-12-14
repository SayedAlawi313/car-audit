# Coroutine sibling cancellation cascade
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Coroutine sibling cancellation cascade]**: - **Coroutine sibling cancellation cascade**: Launching parallel child coroutines inside `CoroutineScope(Job())` or `coroutineScope { }` causes one failed child to cancel all siblings; use `SupervisorJob()` or `supervisorScope { }` to isolate sibling failures.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
