# MediaPlayer.OnBufferingUpdateListener Waiting for 100% Hanging on Local Streams

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Use `OnPreparedListener` and `OnInfoListener` (`MEDIA_INFO_BUFFERING_START` and `MEDIA_INFO_BUFFERING_END`) rather than waiting for `OnBufferingUpdateListener` to reach `100` before hiding loading indicators.
- **Source Context:** Android `MediaPlayer.OnInfoListener` and `OnBufferingUpdateListener` (all Android API levels).
- **Evidence:** Relying on `OnBufferingUpdateListener` reaching `100` can hang loading spinners indefinitely on local files or short streams.
