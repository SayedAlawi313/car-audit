# Visualizer Crashing Without RECORD_AUDIO Runtime Permission

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Request and verify `Manifest.permission.RECORD_AUDIO` at runtime (API 23+) before instantiating `android.media.audiofx.Visualizer(audioSessionId)`.
- **Source Context:** Android `android.media.audiofx.Visualizer` (API 9+, runtime permission API 23+).
- **Evidence:** Instantiating `Visualizer(audioSessionId)` without `RECORD_AUDIO` granted at runtime throws `RuntimeException` or `UnsupportedOperationException`.
