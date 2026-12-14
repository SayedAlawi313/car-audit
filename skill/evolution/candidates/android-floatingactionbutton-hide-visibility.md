# FloatingActionButton hide Visibility
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[hide Visibility]**: hide() sets state to GONE after animation -> Don't manually setVisibility(GONE) or animation won't play
- **Source Context:** Generic Android FloatingActionButton animation
- **Evidence:** FAB disappears instantly without scale-down animation
