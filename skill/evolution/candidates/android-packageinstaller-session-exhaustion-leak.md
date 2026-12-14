# `PackageInstaller` session exhaustion leak
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[`PackageInstaller` session exhaustion leak]**: - **`PackageInstaller` session exhaustion leak**: Creating `PackageInstaller.createSession()` without calling `session.abandon()` on download/I/O failure or cancellation exhausts the ~50-session-per-UID limit and blocks future updates; always call `session.abandon()` in `finally` if uncommitted.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
