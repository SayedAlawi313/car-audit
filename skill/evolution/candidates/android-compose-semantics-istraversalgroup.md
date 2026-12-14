# Compose traversalIndex Ignored Without Parent isTraversalGroup = true

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Set `Modifier.semantics { isTraversalGroup = true }` on the parent container whenever using `traversalIndex` on child Composables.
- **Source Context:** Jetpack Compose UI Semantics `isTraversalGroup` and `traversalIndex` (all Android API levels).
- **Evidence:** Setting `traversalIndex` on Compose children without `isTraversalGroup = true` on their parent container causes TalkBack to ignore the custom traversal order across sibling groups.
