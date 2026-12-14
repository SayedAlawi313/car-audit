# ContentProvider SQL Injection Vulnerability
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[ContentProvider SQL Injection Vulnerability]**: Concatenating raw selection arguments directly in ContentProvider query methods allows SQL injection attacks. -> Use selection string parameter arrays (selectionArgs) instead of string concatenation in SQLiteDatabase query.
- **Source Context:** ContentProvider security
- **Evidence:** Runtime exception and validation trace for android-contentprovider-injection
