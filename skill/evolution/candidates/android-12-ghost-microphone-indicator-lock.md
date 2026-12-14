# Android 12+ ghost microphone indicator lock
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Android 12+ ghost microphone indicator lock]**: - **Android 12+ ghost microphone indicator lock**: Failing to call `AudioRecord`/`MediaRecorder.release()` in `onPause()` keeps the green microphone privacy indicator active and blocks other apps; bind hardware recording strictly to `onResume()`/`onPause()` and nullify on release.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
