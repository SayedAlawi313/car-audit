# MediaSession PlaybackState Actions Masking Failure
- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[MediaSession PlaybackState Actions Masking Failure]**: Setting PlaybackStateCompat.Builder.setActions() without masking supported transport control flags -> Explicitly specify supported media action bitmasks (ACTION_PLAY | ACTION_PAUSE | ACTION_SKIP_TO_NEXT) to prevent media button receiver crashes on unsupported actions.
- **Source Context:** Generic Android MediaSession playback state controls audit
- **Evidence:** Invalid transport action masks cause Bluetooth media button receivers and lock screen controls to trigger unsupported command exceptions.
