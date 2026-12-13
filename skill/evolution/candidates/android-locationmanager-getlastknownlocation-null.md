# LocationManager getLastKnownLocation Null
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[getLastKnownLocation Null]**: Fresh device returns null for last known location -> Handle null and request active location updates
- **Source Context:** Generic Android LocationManager retrieval
- **Evidence:** java.lang.NullPointerException: Attempt to invoke method on a null object reference from getLastKnownLocation
