# Compose LazyListState.scrollToItem() Ignored Before Async Items Load

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Key `LaunchedEffect` on `items.isNotEmpty()` (or `lazyListState.layoutInfo.totalItemsCount`) before calling `lazyListState.scrollToItem(index)` when list data loads asynchronously.
- **Source Context:** Jetpack Compose Foundation `LazyListState.scrollToItem()` (all Android API levels).
- **Evidence:** Calling `scrollToItem(index)` while the list is still empty is a silent no-op, leaving the list at index `0` once async items arrive.
