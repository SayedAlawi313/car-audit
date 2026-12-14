# ContextCompat getColor Theme
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[getColor Theme]**: Doesn't resolve theme attributes (?attr) -> Use MaterialColors.getColor() for theme attribute resolution
- **Source Context:** Generic Android ContextCompat resource retrieval
- **Evidence:** Resources$NotFoundException when trying to resolve ?attr/colorPrimary via ContextCompat
