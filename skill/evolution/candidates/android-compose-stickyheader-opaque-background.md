# Compose LazyColumn.stickyHeader Visual Bleed-Through Without Opaque Background

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Apply an explicit opaque `Modifier.background(...)` to `LazyColumn.stickyHeader` content so scrolling list items do not bleed visually through the pinned header.
- **Source Context:** Jetpack Compose Foundation `LazyListScope.stickyHeader` (all Android API levels).
- **Evidence:** `stickyHeader` pins its composable above scrolling items without providing a default background, causing underlying items to show through when no opaque background is set.
