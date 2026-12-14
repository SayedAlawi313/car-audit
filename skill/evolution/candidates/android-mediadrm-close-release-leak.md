# MediaDrm Missing close() or release() Leaking Hardware Crypto Sessions

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Always call `mediaDrm.close()` (API 28+) or `mediaDrm.release()` (API 18–27) in a `finally` block (or `.use {}` on API 28+) when DRM playback ends.
- **Source Context:** Android `MediaDrm` session management (API 18+ for `release()`, API 28+ for `close()`).
- **Evidence:** Failing to close or release `MediaDrm` leaks limited hardware crypto sessions, eventually throwing `ResourceBusyException` on subsequent playback attempts.
