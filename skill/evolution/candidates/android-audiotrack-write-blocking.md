# AudioTrack write blocking
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[AudioTrack Write]**: Blocking write() on main thread causes ANR -> Use WRITE_NON_BLOCKING or execute in a dedicated audio background thread
- **Source Context:** Generic Android AudioTrack playback
- **Evidence:** ANR Input dispatching timed out during AudioTrack.write()
