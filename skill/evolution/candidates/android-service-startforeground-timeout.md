# Service startForeground Timeout Crash
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[startForeground Timeout]**: Failing to call startForeground within 10s of startForegroundService crashes -> Call startForeground immediately in onCreate/onStartCommand
- **Source Context:** Generic Android Foreground Service init
- **Evidence:** android.app.RemoteServiceException: Context.startForegroundService() did not then call Service.startForeground()
