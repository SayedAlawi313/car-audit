# FusedLocationProvider background
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Background Location]**: Requesting updates from background requires new permission -> Request ACCESS_BACKGROUND_LOCATION on API 29+
- **Source Context:** Generic Android FusedLocationProviderClient
- **Evidence:** java.lang.SecurityException: background location access not granted
