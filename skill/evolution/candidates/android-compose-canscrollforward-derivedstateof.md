# Compose canScrollForward and canScrollBackward Read Directly in Composition

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Wrap `scrollState.canScrollForward` and `scrollState.canScrollBackward` reads in `remember { derivedStateOf { ... } }` when driving UI state in Compose.
- **Source Context:** Jetpack Compose Foundation `ScrollableState.canScrollForward` (all Android API levels).
- **Evidence:** Reading `canScrollForward` or `canScrollBackward` directly inside a Composable body triggers recomposition on every scroll frame.
