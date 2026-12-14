# Compose BasicTextField state hoisting
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[TextField State]**: Modifying text in onValueChange before hoisting causes cursor jump -> Ensure exact state is hoisted without asynchronous delay
- **Source Context:** Generic Android Compose Text Input
- **Evidence:** Cursor jumps to the beginning of the text field when typing rapidly
