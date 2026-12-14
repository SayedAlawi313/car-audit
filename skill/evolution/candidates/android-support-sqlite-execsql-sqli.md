# SupportSQLiteDatabase execSQL SQL Injection
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[SupportSQLiteDatabase execSQL SQL Injection]**: Interpolating user strings into `SupportSQLiteDatabase.execSQL("... " + id)` bypasses parameter binding and causes local SQLi; pass bind arguments via `execSQL("... ?", arrayOf(id))`.
- **Source Context:** Generic Android SupportSQLiteDatabase security audit (PR #94)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
