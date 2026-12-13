# Location Foreground Service Missing Type API 34
- **Target:** $(System.Collections.Hashtable.Target)
- **Rule:** * **[Location Foreground Service Missing Type API 34]**: Starting location foreground service without foregroundServiceType='location' attribute in AndroidManifest.xml throws ForegroundServiceStartNotAllowedException on API 34+. -> Declare android:foregroundServiceType='location' on Service element in manifest.
- **Source Context:** Location foreground service type
- **Evidence:** Runtime exception and validation trace for android-location-fg-service-api34
