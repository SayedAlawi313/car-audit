# MediaRecorder.stop() Throwing RuntimeException on Zero-Length Recording

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Wrap `MediaRecorder.stop()` in `try/catch (RuntimeException)` to delete the corrupt output file and call `reset()` and `release()` when recording is stopped immediately after `start()`.
- **Source Context:** Android `MediaRecorder` lifecycle (all Android API levels).
- **Evidence:** Calling `MediaRecorder.stop()` before any media frames are captured throws `RuntimeException: stop failed`, leaving an empty or corrupt output file on disk.
