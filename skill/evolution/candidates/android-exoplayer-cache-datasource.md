# ExoPlayer CacheDataSourceFactory
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[ExoPlayer Cache Lock]**: Multiple players using the same cache instance throws exception -> Use SimpleCache as a singleton across the app lifecycle
- **Source Context:** Generic Android ExoPlayer Caching
- **Evidence:** java.lang.IllegalStateException: Another SimpleCache instance uses the folder
