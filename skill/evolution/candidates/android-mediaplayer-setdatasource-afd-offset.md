# MediaPlayer.setDataSource(afd.fileDescriptor) Omitting startOffset and length

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Always pass `afd.fileDescriptor`, `afd.startOffset`, and `afd.length` to `MediaPlayer.setDataSource(fd, offset, length)` when playing an `AssetFileDescriptor`.
- **Source Context:** Android `MediaPlayer.setDataSource(FileDescriptor, long, long)` (all Android API levels).
- **Evidence:** Passing `afd.fileDescriptor` to single-argument `setDataSource(fd)` reads from byte 0 of the APK or OBB archive instead of the target asset.
