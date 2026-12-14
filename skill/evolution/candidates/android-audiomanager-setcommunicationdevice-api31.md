# AudioManager.isSpeakerphoneOn Deprecated on API 31+

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Use `AudioManager.setCommunicationDevice(speakerDevice)` and `clearCommunicationDevice()` on API 31+ instead of the deprecated `isSpeakerphoneOn` property.
- **Source Context:** Android `AudioManager.setCommunicationDevice()` (API 31+).
- **Evidence:** `audioManager.isSpeakerphoneOn = true` was deprecated in API 31 and can fail to route VoIP or communication audio on newer devices.
