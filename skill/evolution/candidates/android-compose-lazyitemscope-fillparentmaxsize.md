# Compose LazyColumn fillMaxSize() Ignored Along Scroll Axis Without fillParentMaxSize()

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Use `LazyItemScope.fillParentMaxSize()` (or `fillParentMaxHeight()` / `fillParentMaxWidth()`) instead of `Modifier.fillMaxSize()` when sizing an item to the viewport along the scroll axis of a `LazyColumn` or `LazyRow`.
- **Source Context:** Jetpack Compose Foundation `LazyItemScope` (all Android API levels).
- **Evidence:** `Modifier.fillMaxSize()` inside a lazy list item cannot expand to the viewport along the unbounded scroll axis, collapsing the item to its intrinsic content size.
