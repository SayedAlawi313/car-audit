# Candidate: LocationRequest QUALITY_HIGH_ACCURACY Permission Exception
Target: playbooks/technology/software/mobile/native-and-cross-platform.md
Rule: Setting LocationRequest QUALITY_HIGH_ACCURACY on API 31+ without ACCESS_FINE_LOCATION permission granted throws SecurityException at request time. Check ACCESS_FINE_LOCATION before requesting high accuracy location updates.
Source Context: Native Android location service client
Evidence: SecurityException thrown when invoking FusedLocationProviderClient requestLocationUpdates with QUALITY_HIGH_ACCURACY without fine location
