# Media3 PlaybackParameters Speed Limits
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[PlaybackParameters Speed]**: Speed > 2.0x causes audio track buffer underruns -> Pitch-correct and limit max playback speed based on device capability
- **Source Context:** Generic Android Media3 Playback
- **Evidence:** Audio crackles and drops out when playback speed is set to 3.0x
