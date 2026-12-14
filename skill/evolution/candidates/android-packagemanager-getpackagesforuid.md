# PackageManager getPackagesForUid Null
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[getPackagesForUid Null]**: Returns null if no packages found for UID -> Check for null to prevent NPE during IPC validation
- **Source Context:** Generic Android PackageManager UID lookup
- **Evidence:** java.lang.NullPointerException: Attempt to get length of null array returned by getPackagesForUid
