# MediaMuxer stop before start
- **Target:** skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[MediaMuxer Stop]**: Calling stop() before start() completes throws exception -> Ensure Muxer is successfully started before stopping
- **Source Context:** Generic Android MediaMuxer lifecycle
- **Evidence:** java.lang.IllegalStateException: Failed to stop the muxer
