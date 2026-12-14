# Resources getColor Deprecated
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[getColor Deprecated]**: Ignores modern themes -> Migrate to ContextCompat.getColor(context, id)
- **Source Context:** Generic Android Resources color
- **Evidence:** Compiler warning: getColor(int) is deprecated in API 23
