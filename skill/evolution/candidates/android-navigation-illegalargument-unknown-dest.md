# Navigation Unknown Destination
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Unknown Destination]**: Rapid double-clicks trigger navigate() on already transitioned graph -> Check currentDestination before navigate()
- **Source Context:** Generic Android Jetpack Navigation routing
- **Evidence:** java.lang.IllegalArgumentException: Navigation action/destination cannot be found from the current destination
