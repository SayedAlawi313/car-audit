# Service bindService BIND_ABOVE_CLIENT
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[BIND_ABOVE_CLIENT]**: Binding with ABOVE_CLIENT can cause UI thread starvation -> Use BIND_WAIVE_PRIORITY or 0 unless absolutely necessary
- **Source Context:** Generic Android Service Binding
- **Evidence:** App becomes unresponsive as bounded background service consumes all CPU priority
