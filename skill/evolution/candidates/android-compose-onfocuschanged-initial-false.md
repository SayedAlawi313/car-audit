# Compose Modifier.onFocusChanged Firing isFocused == false on Initial Composition

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Track a `wasFocused` flag before triggering blur validation in `Modifier.onFocusChanged` rather than reacting directly to `!focusState.isFocused`.
- **Source Context:** Jetpack Compose UI Focus `Modifier.onFocusChanged` (all Android API levels).
- **Evidence:** `onFocusChanged` is invoked with `FocusState.isFocused == false` during initial attachment, causing premature validation errors on screen load if `wasFocused` is not tracked.
