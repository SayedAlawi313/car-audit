# SQLiteQueryBuilder Without setStrict(true) and setStrictColumns(true)

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Enable `setStrict(true)` (API 19+) as well as `setStrictColumns(true)` and `setStrictGrammar(true)` (API 30+) on `SQLiteQueryBuilder` when building queries from untrusted `ContentProvider` inputs.
- **Source Context:** Android `SQLiteQueryBuilder.setStrict()` (API 19+ and API 30+).
- **Evidence:** Building `ContentProvider` queries with `SQLiteQueryBuilder` without strict mode allows untrusted callers to inject subqueries via `projection` or `selection`.
