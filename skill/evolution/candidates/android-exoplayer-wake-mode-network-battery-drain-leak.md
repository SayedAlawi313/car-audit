# ExoPlayer `WAKE_MODE_NETWORK` battery drain leak
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[ExoPlayer `WAKE_MODE_NETWORK` battery drain leak]**: - **ExoPlayer `WAKE_MODE_NETWORK` battery drain leak**: Enabling `player.setWakeMode(C.WAKE_MODE_NETWORK)` without calling `player.release()` on session end holds CPU and Wi-Fi `WakeLock`s indefinitely and blocks Doze mode; release the player when audio focus is lost or the session is destroyed.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
