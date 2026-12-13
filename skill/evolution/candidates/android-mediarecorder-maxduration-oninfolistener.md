# MediaRecorder.setMaxDuration() and setMaxFileSize() Without OnInfoListener

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Register `mediaRecorder.setOnInfoListener` to handle `MEDIA_RECORDER_INFO_MAX_DURATION_REACHED` and `MEDIA_RECORDER_INFO_MAX_FILESIZE_REACHED` whenever calling `setMaxDuration()` or `setMaxFileSize()`.
- **Source Context:** Android `MediaRecorder.OnInfoListener` (API 3+).
- **Evidence:** Calling `setMaxDuration()` or `setMaxFileSize()` without `setOnInfoListener` leaves the app unaware when recording stops automatically.
