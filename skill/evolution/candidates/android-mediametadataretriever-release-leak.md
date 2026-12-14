# MediaMetadataRetriever.release() Native Descriptor Leak

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Always call `MediaMetadataRetriever.release()` in a `finally` block (or use `.use {}` on API 29+ where `AutoCloseable` is implemented) after extracting metadata or frames.
- **Source Context:** Android `MediaMetadataRetriever` usage (all Android API levels; `AutoCloseable` added in API 29).
- **Evidence:** `MediaMetadataRetriever` allocates native media/codec resources and file descriptors; failing to call `release()` leaks native memory and file descriptors until `MediaMetadataRetriever` or `MediaPlayer` fails.
