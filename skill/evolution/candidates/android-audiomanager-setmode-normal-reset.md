# AudioManager.setMode(MODE_IN_COMMUNICATION) Not Reset to MODE_NORMAL

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Always restore `audioManager.mode = AudioManager.MODE_NORMAL` when a VoIP or WebRTC call ends after setting `AudioManager.MODE_IN_COMMUNICATION`.
- **Source Context:** Android `android.media.AudioManager.setMode()` (API 11+).
- **Evidence:** Leaving `AudioManager.MODE_IN_COMMUNICATION` active after a call ends leaves the device stuck in earpiece/communication audio routing for subsequent media playback.
