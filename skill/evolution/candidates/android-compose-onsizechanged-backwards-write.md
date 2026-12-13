# Compose Backwards Write Recomposition Loop via onSizeChanged / onGloballyPositioned

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose Backwards Write Recomposition Loop via onSizeChanged / onGloballyPositioned]**: Writing measured dimensions from `Modifier.onSizeChanged` or `Modifier.onGloballyPositioned` into a `MutableState` that is read by composition-phase modifiers (`padding`, `height`, `width`) creates a backwards write after layout, causing 1-frame UI flicker or infinite recomposition loops -> Use `Layout` / `SubcomposeLayout` for measurement-dependent sizing, or restrict `onSizeChanged` state reads to the drawing phase (`Canvas` / `drawWithContent`).
- **Source Context:** Generic Android Jetpack Compose layout phases runtime audit
- **Evidence:** Updating `MutableState` from `onSizeChanged`/`onGloballyPositioned` and reading it in composition-phase modifiers triggers backwards writes, 1-frame flicker, or recomposition loops
