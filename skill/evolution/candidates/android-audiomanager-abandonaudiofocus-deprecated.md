# AudioManager abandonAudioFocus Deprecation
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[abandonAudioFocus Deprecation]**: API 26+ ignores legacy audio focus abandon -> Use abandonAudioFocusRequest on API 26+
- **Source Context:** Generic Android AudioManager focus
- **Evidence:** Audio focus is not properly released on Android 8.0+ devices
