# Compose semantics { focused = true } Not Moving Input Focus

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Use `FocusRequester.requestFocus()` with `Modifier.focusRequester(...)` (rather than `Modifier.semantics { focused = true }`) to move input focus programmatically in Compose.
- **Source Context:** Jetpack Compose UI `FocusRequester` (all Android API levels).
- **Evidence:** Setting `Modifier.semantics { focused = true }` only reports focus state to accessibility services and does not move actual input focus.
