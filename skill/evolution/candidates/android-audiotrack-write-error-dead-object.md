# AudioTrack.write() Blocking Main Thread or Ignoring ERROR_DEAD_OBJECT

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Run `AudioTrack.write()` in `WRITE_BLOCKING` mode on a dedicated background audio thread, and recreate the `AudioTrack` when `write()` returns `AudioTrack.ERROR_DEAD_OBJECT` (`-6`).
- **Source Context:** Android `AudioTrack.write()` and `ERROR_DEAD_OBJECT` (API 24+).
- **Evidence:** Calling `AudioTrack.write()` in `WRITE_BLOCKING` mode on the main thread causes ANRs, and ignoring `ERROR_DEAD_OBJECT` after audio route changes leaves playback stuck.
