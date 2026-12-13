# MediaMuxer.stop() Throwing IllegalStateException When Zero Samples Written

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Track whether at least one sample was written via `MediaMuxer.writeSampleData()` before calling `MediaMuxer.stop()`, and always call `release()` in a `finally` block.
- **Source Context:** Android `MediaMuxer` lifecycle (API 18+).
- **Evidence:** Calling `MediaMuxer.stop()` after `start()` when zero frames or samples were written throws `IllegalStateException: Failed to stop the muxer`.
