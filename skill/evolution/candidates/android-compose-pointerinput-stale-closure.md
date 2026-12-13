# Compose pointerInput Stale Closure When Key Parameter Is Omitted

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose pointerInput Stale Closure When Key Parameter Is Omitted]**: Using `Modifier.pointerInput(Unit) { ... }` while capturing mutable state or lambdas from the surrounding composition causes the gesture coroutine to hold stale references across recompositions -> Pass the captured state or callback as keys to `Modifier.pointerInput(key1, ...)` (or wrap callbacks with `rememberUpdatedState`) so the pointer input block restarts or reads fresh values when inputs change.
- **Source Context:** Generic Android Jetpack Compose pointerInput runtime audit
- **Evidence:** `Modifier.pointerInput(Unit)` does not restart across recompositions, causing captured state or lambdas inside gesture handlers to remain stale
