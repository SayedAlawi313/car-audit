# SensorManager registerListener maxReportLatency
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Sensor Latency]**: Non-zero maxReportLatency batches events in hardware -> Set maxReportLatencyUs to 0 for real-time sensor processing
- **Source Context:** Generic Android SensorManager
- **Evidence:** Sensor events arrive in bursts every 2 seconds instead of continuously
