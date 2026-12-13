# Compose Double KeyEvent Firing Without KeyEventType.KeyDown Check

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose Double KeyEvent Firing Without KeyEventType.KeyDown Check]**: Handling hardware keyboard or D-pad events in `Modifier.onKeyEvent` / `Modifier.onPreviewKeyEvent` without checking `keyEvent.type == KeyEventType.KeyDown` fires actions twice (on both `KeyDown` and `KeyUp`) -> Always guard with `keyEvent.type == KeyEventType.KeyDown` and use `onPreviewKeyEvent` for parent-level shortcut interception before focused children consume the event.
- **Source Context:** Generic Android Jetpack Compose KeyEvent runtime audit
- **Evidence:** Handling `onKeyEvent` / `onPreviewKeyEvent` without checking `KeyEventType.KeyDown` fires actions twice on both `KeyDown` and `KeyUp`
