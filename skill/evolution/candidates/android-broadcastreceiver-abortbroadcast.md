# BroadcastReceiver abortBroadcast Non-Ordered
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[abortBroadcast Non-Ordered]**: Calling abortBroadcast on normal broadcasts throws exception -> Check isOrderedBroadcast before aborting
- **Source Context:** Generic Android BroadcastReceiver processing
- **Evidence:** java.lang.RuntimeException: BroadcastReceiver trying to return result during a non-ordered broadcast
