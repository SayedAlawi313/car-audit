# BroadcastReceiver goAsync Timeout
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[goAsync Timeout]**: goAsync() limits execution to 10 seconds before ANR -> Use WorkManager for operations exceeding 10s even with goAsync
- **Source Context:** Generic Android BroadcastReceiver goAsync
- **Evidence:** ANR triggered because async receiver took 12 seconds to fetch network config
