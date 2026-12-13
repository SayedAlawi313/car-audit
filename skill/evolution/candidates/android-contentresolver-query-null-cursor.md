# ContentResolver query Null Cursor
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[query Null Cursor]**: ContentProvider may return null instead of empty Cursor -> Handle null cursor to prevent NPE
- **Source Context:** Generic Android ContentResolver query
- **Evidence:** java.lang.NullPointerException: Attempt to invoke interface method 'int android.database.Cursor.getCount()' on a null object reference
