# Audio `BECOMING_NOISY` speaker blasting
- **Target:** `skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[Audio `BECOMING_NOISY` speaker blasting]**: - **Audio `BECOMING_NOISY` speaker blasting**: Playing media without registering a `BroadcastReceiver` for `AudioManager.ACTION_AUDIO_BECOMING_NOISY` blasts audio through speakers when Bluetooth/wired headphones disconnect; register the receiver to call `player.pause()` immediately.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
