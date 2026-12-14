# Media3 MediaSession Callback Null
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[MediaSession Callback]**: onAddMediaItems returning empty list halts playback -> Always map incoming MediaItems to local playable MediaItems
- **Source Context:** Generic Android Media3 MediaSession
- **Evidence:** Media playback fails to start when commanded from Android Auto or Bluetooth controller
