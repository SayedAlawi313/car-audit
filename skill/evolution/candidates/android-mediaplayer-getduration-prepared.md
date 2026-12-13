# MediaPlayer.getDuration() Returning -1 Before OnPreparedListener

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Read `mediaPlayer.duration` only after `OnPreparedListener.onPrepared()` fires, and guard `duration > 0` before computing seek-bar bounds or progress percentages.
- **Source Context:** Android `MediaPlayer.getDuration()` (all Android API levels).
- **Evidence:** Calling `getDuration()` before `onPrepared()` fires (or on live streams) returns `-1` or undefined values.
