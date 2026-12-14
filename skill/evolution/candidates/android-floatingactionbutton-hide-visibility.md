# FloatingActionButton hide Visibility
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[hide Visibility]**: hide() sets state to GONE after animation -> Don't manually setVisibility(GONE) or animation won't play
- **Source Context:** Generic Android FloatingActionButton animation
- **Evidence:** FAB disappears instantly without scale-down animation
