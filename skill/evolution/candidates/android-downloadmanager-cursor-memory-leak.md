# `DownloadManager` `Cursor` memory leak
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[`DownloadManager` `Cursor` memory leak]**: - **`DownloadManager` `Cursor` memory leak**: Polling `DownloadManager.query()` in a loop without closing the returned SQLite `Cursor` leaks native cursor memory and triggers OOM; wrap every `query()` call in `cursor.use { ... }`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
