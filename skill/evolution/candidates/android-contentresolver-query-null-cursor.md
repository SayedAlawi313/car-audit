# ContentResolver.query() Returning null on Provider Crash or Missing Authority

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Always handle a `null` return value from `ContentResolver.query()` and close non-null `Cursor` results with `.use {}` or a `finally` block.
- **Source Context:** Android `ContentResolver.query()` (all Android API levels).
- **Evidence:** `ContentResolver.query()` returns `null` if the target `ContentProvider` crashes or the authority is unavailable; dereferencing without a null check throws `NullPointerException`.
