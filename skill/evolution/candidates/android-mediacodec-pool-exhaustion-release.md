# MediaCodec Pool Exhaustion Without stop() and release()

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Always call `mediaCodec.stop()` and `mediaCodec.release()` inside a `finally` block so hardware codec instances are returned to the system pool.
- **Source Context:** Android `MediaCodec` resource management (API 21+, `CodecException.ERROR_INSUFFICIENT_RESOURCES`).
- **Evidence:** Holding `MediaCodec` instances without releasing them exhausts the device's limited hardware codec pool (typically 4–16 concurrent instances), throwing `CodecException` (`ERROR_INSUFFICIENT_RESOURCES`).
