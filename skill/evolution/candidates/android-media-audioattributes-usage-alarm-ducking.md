# AudioAttributes Usage Alarm System Ducking Conflict
- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[AudioAttributes Usage Alarm System Ducking Conflict]**: Setting AudioAttributes.USAGE_ALARM without requesting AUDIOFOCUS_GAIN_TRANSIENT during active media playback -> Request transient audio focus explicitly to ensure critical alarm audio streams bypass system ducking policy and play at full volume.
- **Source Context:** Generic Android AudioAttributes and AudioManager focus audit
- **Evidence:** Audio tracks initialized with USAGE_ALARM without explicit transient focus requests get ducked or attenuated by active background media streams.
