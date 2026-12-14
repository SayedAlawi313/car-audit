# BaseAdapter hasStableIds Optimization
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[hasStableIds Optimization]**: Default false forces full rebind -> Return true and provide unique IDs to optimize ListView updates
- **Source Context:** Generic Android BaseAdapter recycling
- **Evidence:** List items blink and lose focus during data refresh
