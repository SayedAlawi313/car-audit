# DrawerLayout openDrawer Gravity
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[openDrawer Gravity]**: Passing wrong gravity crashes -> Use GravityCompat.START/END matching the drawer's layout_gravity
- **Source Context:** Generic Android DrawerLayout navigation
- **Evidence:** java.lang.IllegalArgumentException: No drawer view found with gravity LEFT
