# rememberUpdatedState closure
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[rememberUpdatedState]**: Long-lived effects capture stale lambda closures -> Wrap lambda in rememberUpdatedState for use in LaunchedEffect
- **Source Context:** Generic Android Compose SideEffects
- **Evidence:** Timer callback references old state variables from the first composition
