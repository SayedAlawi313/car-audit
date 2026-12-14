# Compose Modifier.layout unplaced
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Modifier.layout Place]**: Failing to call place() on Placeable hides content -> Ensure placeable.place() is called inside layout block
- **Source Context:** Generic Android Compose Custom Modifier
- **Evidence:** Composable is completely invisible despite having bounds and drawing commands
