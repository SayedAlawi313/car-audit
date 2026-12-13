# MediaExtractor.release() Omitted in finally Leaking Native Demuxer FDs

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Always call `mediaExtractor.release()` inside a `finally` block after `setDataSource()` and sample extraction complete.
- **Source Context:** Android `MediaExtractor` resource management (API 16+).
- **Evidence:** `MediaExtractor` allocates native file descriptors and demuxer buffers; failing to call `release()` in `finally` leaks native memory and file descriptors.
