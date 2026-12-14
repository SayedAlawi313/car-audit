# Compose Modifier composed
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[composed Modifier]**: Using composed on every Lazy list item degrades performance -> Use Modifier.node or regular Modifier extensions where possible
- **Source Context:** Generic Android Compose Modifier performance
- **Evidence:** Significant frame drops when scrolling LazyColumn with custom composed modifiers
