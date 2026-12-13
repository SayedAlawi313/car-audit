# Compose LazyColumn animateItem Without Stable Keys

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose LazyColumn animateItem Without Stable Keys]**: Using `Modifier.animateItem()` (which replaces deprecated `animateItemPlacement()` in Compose 1.7.0+) inside `LazyColumn` / `LazyRow` without providing a unique, stable `key = { ... }` to `items(...)` causes Compose to track items by index, snapping items instantly instead of animating appearance, disappearance, or reordering -> Always pass a unique, `Bundle`-saveable `key` to `items()` alongside `Modifier.animateItem()`.
- **Source Context:** Generic Android Jetpack Compose LazyColumn item animations audit
- **Evidence:** `Modifier.animateItem()` without a stable `key = { ... }` in `items()` tracks items by index, snapping instead of animating
