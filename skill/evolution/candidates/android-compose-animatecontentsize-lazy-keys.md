# Compose Modifier.animateContentSize() Inside LazyColumn Without Stable Keys

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Always provide stable `key` lambdas in `LazyColumn` or `LazyRow` `items(key = ...)` when using `Modifier.animateContentSize()` on item containers.
- **Source Context:** Jetpack Compose Animation `Modifier.animateContentSize()` inside lazy lists (all Android API levels).
- **Evidence:** Without stable keys, recycled items in `LazyColumn` or `LazyRow` animate from the previous recycled item's height, producing visual jumpiness on scroll.
