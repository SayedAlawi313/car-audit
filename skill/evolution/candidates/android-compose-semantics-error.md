# Compose Invalid Input Fields Missing semantics { error(...) }

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Add `Modifier.semantics { error(message) }` (or `isError = true` on Material 3 `TextField`) whenever an input field is in an invalid validation state.
- **Source Context:** Jetpack Compose UI Semantics `SemanticsPropertyReceiver.error()` (all Android API levels).
- **Evidence:** Showing a visual error message below a custom input without `semantics { error(...) }` prevents TalkBack from announcing the validation error when the field is focused.
