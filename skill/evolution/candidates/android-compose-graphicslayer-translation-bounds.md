# Compose Modifier.graphicsLayer Translation Not Moving Layout or Clip Bounds

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Use `Modifier.offset { IntOffset(...) }` instead of `Modifier.graphicsLayer { translationX/Y = ... }` when layout, touch, or parent `Modifier.clip()` bounds must move with the translated Composable.
- **Source Context:** Jetpack Compose UI Graphics `GraphicsLayerScope.translationY` (all Android API levels).
- **Evidence:** `graphicsLayer` shifts visual rendering without moving layout bounds, so parent `Modifier.clip()` or sibling layout bounds still clip and measure at the untranslated position.
