# ExoPlayer CacheDataSourceFactory
- **Target:** skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[ExoPlayer Cache Lock]**: Multiple players using the same cache instance throws exception -> Use SimpleCache as a singleton across the app lifecycle
- **Source Context:** Generic Android ExoPlayer Caching
- **Evidence:** java.lang.IllegalStateException: Another SimpleCache instance uses the folder
