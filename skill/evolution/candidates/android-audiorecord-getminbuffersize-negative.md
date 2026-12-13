# AudioRecord.getMinBufferSize() Negative Error Return Crash

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Check that `AudioRecord.getMinBufferSize()` returns a value `> 0` before passing it to the `AudioRecord` constructor, handling `ERROR_BAD_VALUE` (`-2`) and `ERROR` (`-1`) gracefully.
- **Source Context:** Android `android.media.AudioRecord` initialization (all Android API levels).
- **Evidence:** `AudioRecord.getMinBufferSize()` returns `ERROR_BAD_VALUE` (`-2`) or `ERROR` (`-1`) on unsupported sample-rate, channel, or encoding combinations; passing a negative buffer size to `AudioRecord(...)` throws `IllegalArgumentException`.
