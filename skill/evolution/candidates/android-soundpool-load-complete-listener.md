# SoundPool Play Before Load Complete
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[SoundPool Play Before Load Complete]**: Calling `soundPool.play(soundId, ...)` immediately after `soundPool.load()` before async decoding completes silently drops the sound; attach `setOnLoadCompleteListener` and call `play()` only after the callback fires.
- **Source Context:** Generic Android SoundPool audio playback (PR #98)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
