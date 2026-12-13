# Media3 / ExoPlayer Wrong-Thread IllegalStateException

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Media3 / ExoPlayer Wrong-Thread IllegalStateException]**: Calling `ExoPlayer` methods (`play()`, `pause()`, `prepare()`) from a background thread, network callback, or non-application `Looper` throws `IllegalStateException: Player is accessed on the wrong thread` -> Dispatch all `Player` interactions onto `Player.getApplicationLooper()` (typically `Dispatchers.Main` / `Looper.getMainLooper()`), or configure a dedicated `Looper` via `ExoPlayer.Builder(context).setLooper(...)`.
- **Source Context:** Generic Android Media3 ExoPlayer threading runtime audit
- **Evidence:** Accessing `ExoPlayer` from a non-application `Looper` thread throws `IllegalStateException: Player is accessed on the wrong thread`
