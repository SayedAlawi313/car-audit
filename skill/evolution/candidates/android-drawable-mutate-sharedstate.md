# Drawable mutate Shared State
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[mutate Shared State]**: Changing Drawable tint affects all instances -> Call mutate() before modifying Drawable properties
- **Source Context:** Generic Android Drawable state modification
- **Evidence:** All icons of the same resource change color when one is tinted
