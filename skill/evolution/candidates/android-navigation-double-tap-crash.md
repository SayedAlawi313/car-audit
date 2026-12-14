# Navigation Double Tap Unknown Destination Crash
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Navigation Double Tap Unknown Destination Crash]**: Rapidly double-tapping a button that calls `NavController.navigate()` may crash if the first tap removes the current destination from the graph and the second tap executes on the new context -> Wrap `navigate()` calls with a check matching `navController.currentDestination?.id`.
- **Source Context:** Generic Android Subsystem audit
- **Evidence:** java.lang.IllegalArgumentException: Navigation action/destination X cannot be found from the current destination Y
