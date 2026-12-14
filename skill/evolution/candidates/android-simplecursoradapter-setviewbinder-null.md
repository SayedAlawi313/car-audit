# SimpleCursorAdapter setViewBinder Null
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[setViewBinder Null]**: Binder returning false falls back to default -> Return true in ViewBinder to prevent default text mapping
- **Source Context:** Generic Android SimpleCursorAdapter binding
- **Evidence:** ImageView shows string representation of BLOB data
