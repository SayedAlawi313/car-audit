# FGS dataSync Type API 34+
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[FGS Type Missing]**: API 34+ requires explicit foregroundServiceType -> Declare dataSync (or appropriate type) in manifest and Service start
- **Source Context:** Generic Android Foreground Service launch
- **Evidence:** java.lang.SecurityException: Starting FGS without a type specified
