# MaterialTimePicker Builder Format
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Builder Format]**: Default is CLOCK_12H -> Check TimeFormat.CLOCK_24H based on DateFormat.is24HourFormat(context)
- **Source Context:** Generic Android MaterialTimePicker formatting
- **Evidence:** Time picker shows AM/PM even when device is set to 24-hour format
