# `ContentResolver.query` Parameter SQL Injection
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[`ContentResolver.query` Parameter SQL Injection]**: Interpolating user or external input directly into the `selection` string of `ContentResolver.query()` exposes the underlying SQLite engine to SQL injection -> Use parameterized placeholders (`"display_name = ?"`) and pass values via `selectionArgs`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
