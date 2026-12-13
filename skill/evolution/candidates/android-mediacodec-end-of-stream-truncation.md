# MediaCodec Missing BUFFER_FLAG_END_OF_STREAM Truncating Tail Frames

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Pass `MediaCodec.BUFFER_FLAG_END_OF_STREAM` on the final `queueInputBuffer()` call and continue draining `dequeueOutputBuffer()` until an output buffer with `BUFFER_FLAG_END_OF_STREAM` is received.
- **Source Context:** Android `android.media.MediaCodec` encoding and decoding loops (API 16+).
- **Evidence:** Omitting `BUFFER_FLAG_END_OF_STREAM` on the final input buffer—or stopping output draining before receiving `BUFFER_FLAG_END_OF_STREAM`—silently truncates the final encoded or decoded media frames.
