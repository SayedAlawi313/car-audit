# Room fallbackToDestructiveMigration
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Room Destructive Migration]**: fallbackToDestructiveMigration wipes all user data on schema bump -> Only use for caches, implement proper Migrations for user data
- **Source Context:** Generic Android Room Database Migration
- **Evidence:** Users report all locally saved data is lost after app update
