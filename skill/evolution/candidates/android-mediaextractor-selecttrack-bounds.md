# MediaExtractor selectTrack bounds
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[MediaExtractor Bounds]**: Selecting a track index >= getTrackCount() crashes -> Always validate track index against getTrackCount()
- **Source Context:** Generic Android MediaExtractor processing
- **Evidence:** java.lang.IllegalArgumentException: Invalid track id: 2
