# Coroutine `runInterruptible` Room database deadlock
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[Coroutine `runInterruptible` Room database deadlock]**: - **Coroutine `runInterruptible` Room database deadlock**: Wrapping blocking SQLite/Room transactions in `runInterruptible { ... }` can interrupt the thread while holding a native SQLite WAL lock, permanently deadlocking DB queries; use Room's native `suspend fun` DAOs instead.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
