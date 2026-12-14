# StateListDrawable addState Order
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[addState Order]**: Default state catches all -> Add specific states (e.g. state_pressed) before default empty state array
- **Source Context:** Generic Android StateListDrawable population
- **Evidence:** Pressed state drawable is never shown when clicking the view
