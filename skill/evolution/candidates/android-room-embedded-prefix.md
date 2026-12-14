# Room Embedded Prefix Collision
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Room Embedded Prefix]**: Multiple @Embedded of same type cause column name collisions -> Use the prefix property in @Embedded
- **Source Context:** Generic Android Room Entity Schema
- **Evidence:** Compiler error: Multiple fields have the same columnName
