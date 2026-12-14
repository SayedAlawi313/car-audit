# AudioTrack write blocking
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[AudioTrack Write]**: Blocking write() on main thread causes ANR -> Use WRITE_NON_BLOCKING or execute in a dedicated audio background thread
- **Source Context:** Generic Android AudioTrack playback
- **Evidence:** ANR Input dispatching timed out during AudioTrack.write()
