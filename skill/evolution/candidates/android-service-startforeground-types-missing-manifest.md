# Service startForeground Type Missing Manifest
- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[Service startForeground Type Missing Manifest]**: Invoking Service.startForeground() with specific service types on Android 14+ without declaring matching <foregroundServiceType> attributes in AndroidManifest.xml -> Declare specific foreground service types in the manifest and request appropriate runtime permissions before promoting services to foreground status.
- **Source Context:** Generic Android Foreground Service runtime permissions audit
- **Evidence:** Calling startForeground() on Android 14+ with an undeclared foreground service type throws MissingForegroundServiceTypeException and terminates the host process.
