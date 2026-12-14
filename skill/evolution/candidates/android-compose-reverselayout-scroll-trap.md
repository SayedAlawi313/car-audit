# Compose LazyColumn reverseLayout Scroll Trap
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose LazyColumn reverseLayout Scroll Trap]**: Appending new messages to the end of `LazyColumn(reverseLayout = true)` pushes them to the top and shifts the viewport; reverse the underlying list (`list.reversed()`) and prepend new items at index 0.
- **Source Context:** Generic Android Compose chat list layout (PR #100)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
