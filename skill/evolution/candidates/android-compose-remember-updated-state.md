# rememberUpdatedState closure
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[rememberUpdatedState]**: Long-lived effects capture stale lambda closures -> Wrap lambda in rememberUpdatedState for use in LaunchedEffect
- **Source Context:** Generic Android Compose SideEffects
- **Evidence:** Timer callback references old state variables from the first composition
