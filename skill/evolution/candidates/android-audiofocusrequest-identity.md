# AudioFocusRequest Instance Identity Requirement on abandonAudioFocusRequest

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[AudioFocusRequest Instance Identity Requirement on abandonAudioFocusRequest]**: Passing a newly constructed `AudioFocusRequest` to `AudioManager.abandonAudioFocusRequest()` instead of the exact instance passed to `requestAudioFocus()`, or starting playback without checking `AUDIOFOCUS_REQUEST_GRANTED`, leaks audio focus or plays over active calls/media -> Retain the `AudioFocusRequest` instance and pass that same instance to `abandonAudioFocusRequest()`, or delegate audio focus to Media3/ExoPlayer via `setAudioAttributes(..., handleAudioFocus = true)`.
- **Source Context:** Generic Android AudioManager AudioFocusRequest runtime audit
- **Evidence:** Passing a new `AudioFocusRequest` instance to `abandonAudioFocusRequest()` fails to release focus, and ignoring `AUDIOFOCUS_REQUEST_GRANTED` plays over active calls/media
