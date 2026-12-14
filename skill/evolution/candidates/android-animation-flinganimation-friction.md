# FlingAnimation friction validation
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[FlingAnimation Friction]**: Friction <= 0 crashes -> Ensure friction parameter is > 0 before starting fling
- **Source Context:** Generic Android FlingAnimation
- **Evidence:** java.lang.IllegalArgumentException: Friction must be positive
