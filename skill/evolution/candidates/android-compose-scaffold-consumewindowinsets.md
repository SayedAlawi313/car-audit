# Compose Scaffold Double Inset Padding Without consumeWindowInsets()

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Apply `Modifier.consumeWindowInsets(innerPadding)` before `imePadding()` or `navigationBarsPadding()` when passing `Scaffold` `innerPadding` to children that also apply inset modifiers.
- **Source Context:** Jetpack Compose Foundation Layout `Modifier.consumeWindowInsets()` (all Android API levels).
- **Evidence:** Applying `Scaffold` `innerPadding` alongside `imePadding()` or `navigationBarsPadding()` without `consumeWindowInsets(innerPadding)` applies the system bar or IME inset twice.
