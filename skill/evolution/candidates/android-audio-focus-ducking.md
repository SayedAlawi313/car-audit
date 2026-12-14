# Audio Focus Ducking
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Audio Focus]**: Requesting `AUDIOFOCUS_GAIN_TRANSIENT_MAY_DUCK` without lowering playback volume -> Overpowers other media playback during notifications; explicitly lower player volume when ducking.
- **Source Context:** Generic Android AudioManager audio focus audit
- **Evidence:** Systems rely on app implementations to duck audio volume unless `AudioFocusRequest` handles ducking automatically.
