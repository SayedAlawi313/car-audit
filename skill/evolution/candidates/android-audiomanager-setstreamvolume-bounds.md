# AudioManager.setStreamVolume() Exceeding getStreamMaxVolume() Bounds

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Clamp the volume index to `0..audioManager.getStreamMaxVolume(streamType)` (or `getStreamMinVolume(streamType)` on API 28+) before calling `AudioManager.setStreamVolume()`.
- **Source Context:** Android `AudioManager.setStreamVolume()` (all Android API levels).
- **Evidence:** Calling `setStreamVolume()` with an out-of-range index throws `IllegalArgumentException` or `SecurityException` on some devices.
