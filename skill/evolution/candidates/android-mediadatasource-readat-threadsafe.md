# MediaDataSource.readAt() Thread-Safety and close() Resource Leaks

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Synchronize `MediaDataSource.readAt()` and `close()` against concurrent native media threads, and release backing streams or buffers inside `close()`.
- **Source Context:** Android `MediaDataSource` custom media streaming (API 23+).
- **Evidence:** `readAt(position, buffer, offset, size)` is invoked from native media threads and may be called concurrently; failing to synchronize or close backing resources causes data corruption or FD leaks.
