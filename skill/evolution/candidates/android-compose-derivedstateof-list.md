# Compose derivedStateOf List
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[derivedStateOf Dependency]**: Missing state reads inside derivedStateOf body breaks invalidation -> Ensure the state object is actively read inside the derived block
- **Source Context:** Generic Android Compose State observation
- **Evidence:** Derived state never updates when the underlying MutableStateList changes
