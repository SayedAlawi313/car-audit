# Compose Material 3 SwipeToDismissBox Side-Effect Inside confirmValueChange

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Keep `confirmValueChange` in `rememberSwipeToDismissBoxState` pure and side-effect-free; observe `currentValue` in a `LaunchedEffect` to trigger destructive delete or archive actions after the swipe settles.
- **Source Context:** Jetpack Compose Material 3 `SwipeToDismissBox` and `SwipeToDismissBoxState` (all Android API levels).
- **Evidence:** `confirmValueChange` is invoked during drag and fling gestures and can fire multiple times or before the animation settles, causing duplicate or premature mutations if side effects are executed directly inside it.
