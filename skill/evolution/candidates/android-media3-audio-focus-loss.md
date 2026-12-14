# Media3 ExoPlayer Audio Focus Transient Loss
- **Target:** skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[ExoPlayer Audio Focus Transient Loss]**: Playing audio via ExoPlayer without configuring AudioAttributes and AudioFocusRequest causes media playback to continue over incoming phone calls or notifications. -> Configure ExoPlayer Builder with proper AudioAttributes and enable handleAudioBecomingNoisy.
- **Source Context:** Media3 ExoPlayer audio focus
- **Evidence:** Runtime exception and validation trace for android-media3-audio-focus-loss
