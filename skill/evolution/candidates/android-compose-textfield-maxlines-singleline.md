# Compose TextField maxLines = 1 Without singleLine = true Allowing Newlines

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Set `singleLine = true` (rather than only `maxLines = 1`) on Compose `TextField` / `BasicTextField` when single-line input is required.
- **Source Context:** Jetpack Compose `TextField` and `BasicTextField` (all Android API levels).
- **Evidence:** Setting `maxLines = 1` without `singleLine = true` still allows `\n` characters to be inserted into the text state and scrolls vertically, whereas `singleLine = true` forces horizontal scrolling and converts Enter into an IME action.
