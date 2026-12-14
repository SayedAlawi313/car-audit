# FusedLocationProviderClient Missing LocationCallback Removal
- **Target:** skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[FusedLocationProviderClient Callback Leak]**: Requesting location updates via FusedLocationProviderClient without removing LocationCallback in Activity onDestroy causes permanent activity memory leaks. -> Invoke fusedLocationClient.removeLocationUpdates(locationCallback) in lifecycle onDestroy.
- **Source Context:** FusedLocationProviderClient location updates
- **Evidence:** Runtime exception and validation trace for android-location-fused-provider-client-leak
