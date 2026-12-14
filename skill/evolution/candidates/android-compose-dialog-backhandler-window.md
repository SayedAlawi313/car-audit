# Compose Dialog BackHandler Ignored Because Dialog Uses a Separate Window

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Handle back presses inside Compose `Dialog` via `onDismissRequest` with `DialogProperties(dismissOnBackPress = true)` rather than placing a `BackHandler` inside the `Dialog` content.
- **Source Context:** Jetpack Compose UI `Dialog` and `DialogProperties` (all Android API levels).
- **Evidence:** `Dialog` attaches to its own `Window` rather than the host `Activity`'s `OnBackPressedDispatcher`, so a `BackHandler` inside `Dialog` content is ignored on system back presses.
