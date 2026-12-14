# ContentProviderClient Missing close or release Leak
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[ContentProviderClient Missing close or release Leak]**: Acquiring a `ContentProviderClient` via `contentResolver.acquireContentProviderClient()` without calling `close()` (API 24+) or `release()` (API < 24) in a `finally` / `use {}` block leaks the binder reference and keeps the remote provider process alive -> Always wrap `ContentProviderClient` in `try { ... } finally { client.close() }` (or `release()` on API < 24).
- **Source Context:** Generic Android ContentProviderClient binder-leak audit
- **Evidence:** `StrictMode` `InstanceCountViolation` or leaked `ContentProviderClient` reference logged when `close()`/`release()` is omitted.
