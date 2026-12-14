# WorkManager Constraints UNMETERED
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Constraints UNMETERED]**: UNMETERED constraint prevents execution on many 5G unlimited plans -> Use CONNECTED unless strictly downloading massive files
- **Source Context:** Generic Android WorkManager Constraints
- **Evidence:** WorkRequest never executes for users on cellular data plans without WiFi
