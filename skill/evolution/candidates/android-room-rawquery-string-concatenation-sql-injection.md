# Room `@RawQuery` String Concatenation SQL Injection
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[Room `@RawQuery` String Concatenation SQL Injection]**: Building `@RawQuery` SQL with string interpolation (`"WHERE name = '$input'"`) bypasses Room parameter binding -> Use `SimpleSQLiteQuery("... WHERE name = ?", arrayOf(input))` with positional bind args.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
