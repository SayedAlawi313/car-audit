# Compose onGloballyPositioned Loop
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[onGloballyPositioned Loop]**: Updating state inside onGloballyPositioned triggers infinite recomposition -> Use derivedStateOf or structural modifiers
- **Source Context:** Generic Android Compose Layout positioning
- **Evidence:** App freezes due to continuous layout passes and 100% CPU usage
