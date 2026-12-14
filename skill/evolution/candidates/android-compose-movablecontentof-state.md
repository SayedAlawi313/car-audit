# Compose movableContentOf State
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[movableContentOf State]**: Moving stateful components without movableContentOf destroys state -> Wrap in movableContentOf to preserve internal state across tree moves
- **Source Context:** Generic Android Compose Layout Nodes
- **Evidence:** TextField loses input focus and text when parent container changes layout type
