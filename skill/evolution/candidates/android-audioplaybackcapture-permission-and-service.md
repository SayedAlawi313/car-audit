# AudioPlaybackCaptureConfiguration Missing MediaProjection and Permission
- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[AudioPlaybackCaptureConfiguration Missing MediaProjection and Permission]**: Building `AudioPlaybackCaptureConfiguration.Builder(mediaProjection)` on Android 10+ (API 29+) without both `RECORD_AUDIO` runtime permission and an active `MediaProjection` token (plus `FOREGROUND_SERVICE_MEDIA_PROJECTION` on API 34+) throws `SecurityException` or `UnsupportedOperationException` -> Request `RECORD_AUDIO` and user `MediaProjection` consent, and declare `foregroundServiceType="mediaProjection"` on the capturing service.
- **Source Context:** Generic Android AudioPlaybackCapture runtime audit
- **Evidence:** `AudioRecord.Builder.setAudioPlaybackCaptureConfig()` throws `UnsupportedOperationException` or `SecurityException` when `RECORD_AUDIO` or `MediaProjection` is missing.
