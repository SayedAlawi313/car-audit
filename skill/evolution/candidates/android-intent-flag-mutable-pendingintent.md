# PendingIntent FLAG_MUTABLE
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[PendingIntent FLAG_MUTABLE]**: Target S+ (API 31+) requires explicit mutability flag -> Use FLAG_IMMUTABLE or FLAG_MUTABLE explicitly
- **Source Context:** Generic Android PendingIntent creation
- **Evidence:** java.lang.IllegalArgumentException: ... must specify either FLAG_IMMUTABLE or FLAG_MUTABLE
