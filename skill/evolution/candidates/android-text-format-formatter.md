# Formatter formatFileSize context
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[formatFileSize Locale]**: Uses device locale (e.g. comma decimals) causing parsing errors -> Use specific Locale format if machine parsing is needed later
- **Source Context:** Generic Android Formatter
- **Evidence:** NumberFormatException when parsing '1,5 MB' on EU locales
