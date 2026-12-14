# MediaExtractor selectTrack bounds
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[MediaExtractor Bounds]**: Selecting a track index >= getTrackCount() crashes -> Always validate track index against getTrackCount()
- **Source Context:** Generic Android MediaExtractor processing
- **Evidence:** java.lang.IllegalArgumentException: Invalid track id: 2
