# DrawerLayout openDrawer Gravity
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[openDrawer Gravity]**: Passing wrong gravity crashes -> Use GravityCompat.START/END matching the drawer's layout_gravity
- **Source Context:** Generic Android DrawerLayout navigation
- **Evidence:** java.lang.IllegalArgumentException: No drawer view found with gravity LEFT
