# FusedLocationProviderClient.requestLocationUpdates() Missing removeLocationUpdates()

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Always pair `FusedLocationProviderClient.requestLocationUpdates()` with `removeLocationUpdates(callback)` in `onPause()` or `onStop()` (or `DisposableEffect.onDispose` in Compose).
- **Source Context:** Google Play Services `FusedLocationProviderClient` (all Android API levels).
- **Evidence:** Registering a `LocationCallback` without calling `removeLocationUpdates(callback)` leaks the callback and keeps GPS or network location active in the background.
