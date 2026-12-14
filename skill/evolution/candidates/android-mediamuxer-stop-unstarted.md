# MediaMuxer stop before start
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[MediaMuxer Stop]**: Calling stop() before start() completes throws exception -> Ensure Muxer is successfully started before stopping
- **Source Context:** Generic Android MediaMuxer lifecycle
- **Evidence:** java.lang.IllegalStateException: Failed to stop the muxer
