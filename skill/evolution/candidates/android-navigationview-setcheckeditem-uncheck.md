# NavigationView setCheckedItem Uncheck
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[setCheckedItem Uncheck]**: Only one item can be checked in a group -> Group items in menu XML with checkableBehavior='single'
- **Source Context:** Generic Android NavigationView selection
- **Evidence:** Multiple navigation items appear highlighted simultaneously
