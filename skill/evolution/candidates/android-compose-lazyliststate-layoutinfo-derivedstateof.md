# Compose LazyListState.layoutInfo.totalItemsCount Read Directly in Composition

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Wrap `lazyListState.layoutInfo.totalItemsCount` reads in `remember { derivedStateOf { ... } }` when driving UI state in Compose.
- **Source Context:** Jetpack Compose Foundation `LazyListLayoutInfo.totalItemsCount` (all Android API levels).
- **Evidence:** Reading `layoutInfo.totalItemsCount` directly inside a Composable body triggers recomposition on every scroll frame.
