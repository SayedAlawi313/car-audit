# ParcelFileDescriptor.open Missing close Leak
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[ParcelFileDescriptor.open Missing close Leak]**: Opening a `ParcelFileDescriptor` via `ParcelFileDescriptor.open()` or `ContentResolver.openFileDescriptor()` without closing it in a `use {}` or `finally` block leaks native file descriptors until GC finalization, risking `Too many open files` (`EMFILE`) -> Always wrap `ParcelFileDescriptor` in `.use { pfd -> ... }` and close any derived `FileInputStream`/`FileOutputStream`.
- **Source Context:** Generic Android ParcelFileDescriptor resource-leak audit
- **Evidence:** `StrictMode` `LeakedClosableViolation` or `EMFILE` crash when `ParcelFileDescriptor` is not closed after reading/writing.
