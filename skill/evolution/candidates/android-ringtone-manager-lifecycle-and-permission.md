# RingtoneManager Playback Lifecycle and Media Permission
- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[RingtoneManager Playback Lifecycle and Media Permission]**: Calling `RingtoneManager.getRingtone()` with a custom external-storage audio URI on Android 13+ (API 33) without `READ_MEDIA_AUDIO` (or `READ_EXTERNAL_STORAGE` on older APIs) falls back or fails silently, and omitting `Ringtone.stop()` on teardown leaves audio looping -> Request `READ_MEDIA_AUDIO` on API 33+ for user-selected audio URIs, check for `null` return from `getRingtone()`, and call `ringtone.stop()` in `onStop()`/`onDestroy()`.
- **Source Context:** Generic Android RingtoneManager playback runtime audit
- **Evidence:** `RingtoneManager.getRingtone()` returns `null` or falls back to default tone when `READ_MEDIA_AUDIO` is missing for external audio URIs on API 33+.
