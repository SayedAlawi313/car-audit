# Room Embedded Prefix Collision
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[Room Embedded Prefix]**: Multiple @Embedded of same type cause column name collisions -> Use the prefix property in @Embedded
- **Source Context:** Generic Android Room Entity Schema
- **Evidence:** Compiler error: Multiple fields have the same columnName
