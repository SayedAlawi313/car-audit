# AudioFocus `abandonAudioFocusRequest` memory leak
- **Target:** `skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[AudioFocus `abandonAudioFocusRequest` memory leak]**: - **AudioFocus `abandonAudioFocusRequest` memory leak**: Calling `requestAudioFocus(AudioFocusRequest)` without `abandonAudioFocusRequest(request)` on pause/stop prevents other media apps from playing and leaks the listener; always abandon focus in `onPause()`/`onStop()`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
