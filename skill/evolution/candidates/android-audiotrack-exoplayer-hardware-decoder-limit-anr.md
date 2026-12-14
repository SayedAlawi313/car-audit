# `AudioTrack` / `ExoPlayer` hardware decoder limit ANR
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[`AudioTrack` / `ExoPlayer` hardware decoder limit ANR]**: - **`AudioTrack` / `ExoPlayer` hardware decoder limit ANR**: Spawning multiple simultaneous `ExoPlayer`/`AudioTrack` instances in feeds exhausts finite `MediaCodec` hardware decoders and freezes/crashes the app; cap active `ExoPlayer`s (1–2) and use `SoundPool` for short SFX.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
