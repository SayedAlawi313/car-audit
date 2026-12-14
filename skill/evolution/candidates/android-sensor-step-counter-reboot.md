# Step Counter Reboot Reset
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Step Counter Reset]**: Value resets to 0 on device reboot -> Persist last known value and detect drops to calculate relative steps
- **Source Context:** Generic Android Step Counter Sensor
- **Evidence:** User step count drops to 0 after battery dies and device restarts
