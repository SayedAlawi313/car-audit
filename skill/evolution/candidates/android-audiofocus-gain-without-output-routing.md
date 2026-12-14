# AudioFocus gain without output routing
- **Target:** `skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[AudioFocus gain without output routing]**: - **AudioFocus gain without output routing**: Starting playback the instant `requestAudioFocus` succeeds while Bluetooth A2DP/SCO is still connecting clips audio or blasts the phone speaker briefly; wait for `ACTION_SCO_AUDIO_STATE_UPDATED` or `AudioTrack` routing confirmation.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
