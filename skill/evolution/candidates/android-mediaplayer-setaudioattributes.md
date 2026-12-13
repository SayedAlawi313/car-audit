# MediaPlayer.setAudioStreamType() Deprecated in Favor of AudioAttributes

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Use `mediaPlayer.setAudioAttributes(AudioAttributes.Builder().setUsage(USAGE_MEDIA).setContentType(CONTENT_TYPE_MUSIC).build())` instead of deprecated `setAudioStreamType()`.
- **Source Context:** Android `MediaPlayer.setAudioAttributes()` (API 21+; `setAudioStreamType()` deprecated in API 26).
- **Evidence:** Using `setAudioStreamType(AudioManager.STREAM_MUSIC)` instead of `AudioAttributes` loses semantic audio routing and ducking metadata.
