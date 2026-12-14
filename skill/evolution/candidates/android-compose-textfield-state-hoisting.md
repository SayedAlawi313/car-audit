# Compose BasicTextField state hoisting
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[TextField State]**: Modifying text in onValueChange before hoisting causes cursor jump -> Ensure exact state is hoisted without asynchronous delay
- **Source Context:** Generic Android Compose Text Input
- **Evidence:** Cursor jumps to the beginning of the text field when typing rapidly
