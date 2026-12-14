# SoundPool Play Before OnLoadCompleteListener
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[SoundPool Play Before OnLoadCompleteListener]**: Calling `SoundPool.play()` immediately after `SoundPool.load()` without waiting for `SoundPool.OnLoadCompleteListener.onLoadComplete()` silently fails (returning stream ID `0`) because audio decoding is asynchronous -> Track loaded `soundId` values in `OnLoadCompleteListener` (checking `status == 0`) before calling `play()`, and call `SoundPool.release()` on lifecycle teardown.
- **Source Context:** Generic Android SoundPool audio playback runtime audit
- **Evidence:** `SoundPool.play()` returns `0` (failure) when invoked before `OnLoadCompleteListener` reports `status == 0` for the target `soundId`.
