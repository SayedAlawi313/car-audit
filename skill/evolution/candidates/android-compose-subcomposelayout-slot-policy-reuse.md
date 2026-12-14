# Compose SubcomposeLayout Custom Slot Identity Stale Node Leak
- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Compose SubcomposeLayout Custom Slot Identity Stale Node Leak]**: Generating dynamic string keys in SubcomposeLayout without passing a custom SubcomposeSlotReusePolicy -> Implement a custom SubcomposeSlotReusePolicy or use stable keys to prevent layout slot leak and composition invalidation overhead.
- **Source Context:** Generic Android Jetpack Compose custom layout performance audit
- **Evidence:** Unbounded composition slot keys in SubcomposeLayout bypass node recycling, causing growing memory allocation overhead during list scrolling.
