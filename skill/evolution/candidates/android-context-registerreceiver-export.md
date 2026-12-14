# registerReceiver RECEIVER_EXPORTED
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[registerReceiver Export]**: API 33+ throws if export flag missing -> Add Context.RECEIVER_NOT_EXPORTED or RECEIVER_EXPORTED
- **Source Context:** Generic Android BroadcastReceiver registration
- **Evidence:** java.lang.SecurityException: One of RECEIVER_EXPORTED or RECEIVER_NOT_EXPORTED should be specified
