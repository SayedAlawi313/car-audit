# Compose NestedScrollDispatcher Unattached Connection Crash
- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Compose NestedScrollDispatcher Unattached Connection Crash]**: Invoking NestedScrollDispatcher.dispatchPreScroll() inside custom pointer input modifiers without verifying parent connection attachment -> Ensure NestedScrollDispatcher.parent is non-null before dispatching pre-scroll delta offsets to avoid unattached node exceptions.
- **Source Context:** Generic Android Jetpack Compose custom gesture and scroll audit
- **Evidence:** Dispatching nested scroll events from detached modifier nodes throws IllegalStateException during rapid composable item recycling.
