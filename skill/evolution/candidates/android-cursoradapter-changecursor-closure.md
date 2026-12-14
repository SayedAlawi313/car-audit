# CursorAdapter changeCursor Closure
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[changeCursor Closure]**: changeCursor closes the old cursor -> Do not reuse the old cursor after passing it to changeCursor
- **Source Context:** Generic Android CursorAdapter lifecycle
- **Evidence:** android.database.StaleDataException: Attempting to access a closed CursorWindow
