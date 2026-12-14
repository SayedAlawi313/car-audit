# Compose Modifier.layout unplaced
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Modifier.layout Place]**: Failing to call place() on Placeable hides content -> Ensure placeable.place() is called inside layout block
- **Source Context:** Generic Android Compose Custom Modifier
- **Evidence:** Composable is completely invisible despite having bounds and drawing commands
