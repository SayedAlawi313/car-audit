# Compose Modifier.draggable Offset Recomposition via rememberDraggableState

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose Modifier.draggable Offset Recomposition via rememberDraggableState]**: Reading a `rememberDraggableState`-updated offset directly in `Modifier.offset(x = ...)` triggers full recomposition on every drag frame -> Defer the read to the layout phase using `Modifier.offset { IntOffset(offsetX.roundToInt(), 0) }` alongside `rememberDraggableState { delta -> offsetX += delta }`.
- **Source Context:** Generic Android Jetpack Compose rememberDraggableState performance audit
- **Evidence:** Reading drag offset in `Modifier.offset(x = ...)` instead of `Modifier.offset { ... }` triggers per-frame recomposition
