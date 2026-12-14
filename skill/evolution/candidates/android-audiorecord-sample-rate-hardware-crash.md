# `AudioRecord` sample rate hardware crash
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[`AudioRecord` sample rate hardware crash]**: - **`AudioRecord` sample rate hardware crash**: Hardcoding `44100` Hz `CHANNEL_IN_STEREO` crashes with `IllegalArgumentException` on budget/Go/emulator devices that only support `16000` Hz mono; probe `AudioRecord.getMinBufferSize(...) > 0` and fall back to `16000` Hz `CHANNEL_IN_MONO`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
