# Compose derivedStateOf List
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[derivedStateOf Dependency]**: Missing state reads inside derivedStateOf body breaks invalidation -> Ensure the state object is actively read inside the derived block
- **Source Context:** Generic Android Compose State observation
- **Evidence:** Derived state never updates when the underlying MutableStateList changes
