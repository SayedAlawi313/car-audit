# BottomNavigationView setOnItemSelectedListener Return
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[setOnItemSelectedListener Return]**: Returning false prevents selection state update -> Return true to visually update the bottom nav
- **Source Context:** Generic Android BottomNavigationView interaction
- **Evidence:** Fragment switches but bottom navigation icon remains unselected
