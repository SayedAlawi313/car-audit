# MediaRecorder Hardcoded Bitrates Failing Without CamcorderProfile or EncoderProfiles

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Query `CamcorderProfile.getAll()` or `EncoderProfiles` (API 31+) for supported device profiles rather than hardcoding `MediaRecorder` video or audio bitrates and resolutions.
- **Source Context:** Android `CamcorderProfile.getAll()` and `EncoderProfiles` (API 31+).
- **Evidence:** Hardcoding `MediaRecorder` bitrates or resolutions without querying device capabilities throws `IllegalStateException` or `RuntimeException` on `prepare()` or `start()` on unsupported hardware.
