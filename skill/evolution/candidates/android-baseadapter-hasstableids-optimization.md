# BaseAdapter hasStableIds Optimization
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[hasStableIds Optimization]**: Default false forces full rebind -> Return true and provide unique IDs to optimize ListView updates
- **Source Context:** Generic Android BaseAdapter recycling
- **Evidence:** List items blink and lose focus during data refresh
