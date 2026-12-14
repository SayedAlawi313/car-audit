# ContentProvider getType null
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[ContentProvider getType]**: Returning null breaks strict intent resolution -> Return a valid MIME type or '*/*' if unknown
- **Source Context:** Generic Android ContentProvider MIME types
- **Evidence:** Intent resolution fails for ACTION_VIEW because MIME type cannot be resolved
