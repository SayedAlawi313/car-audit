# MediaPlayer.setDataSource(FileInputStream.fd) Leaking FileInputStream Wrapper

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Wrap `FileInputStream` in `.use {}` (or close it in `finally`) immediately after passing `fis.fd` to `MediaPlayer.setDataSource(fd)`.
- **Source Context:** Android `MediaPlayer.setDataSource()` with `FileDescriptor` (all Android API levels).
- **Evidence:** `MediaPlayer.setDataSource(fd)` duplicates the native descriptor internally; failing to close the `FileInputStream` afterward leaks the Java stream wrapper.
