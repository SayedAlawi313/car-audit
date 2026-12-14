# Compose LazyColumn itemsIndexed Keying by index Breaking State and Animations

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Key `LazyColumn` or `LazyRow` `items` and `itemsIndexed` on a stable, unique item ID rather than the list `index`.
- **Source Context:** Jetpack Compose Foundation `LazyListScope` item keys (all Android API levels).
- **Evidence:** Keying by `index` breaks `rememberSaveable` item state and `animateItem()` animations on insertions, deletions, or reordering because `index` shifts for every subsequent item.
