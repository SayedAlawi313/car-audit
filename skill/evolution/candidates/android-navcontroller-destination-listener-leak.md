# NavController OnDestinationChangedListener Leak
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[NavController OnDestinationChangedListener Leak]**: Calling `navController.addOnDestinationChangedListener()` inside `Fragment.onViewCreated()` without calling `removeOnDestinationChangedListener()` in `onDestroyView()` accumulates duplicate listeners across back-stack navigation and retains destroyed view bindings -> Store the listener reference and call `navController.removeOnDestinationChangedListener(listener)` in `onDestroyView()`.
- **Source Context:** Generic Android Jetpack Navigation listener audit
- **Evidence:** `OnDestinationChangedListener` fires multiple times per navigation event after `Fragment` view recreation when not removed in `onDestroyView()`.
