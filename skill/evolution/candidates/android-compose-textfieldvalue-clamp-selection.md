# Compose TextFieldValue Filtering in onValueChange Without Clamping selection

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Clamp `TextFieldValue.selection` to `0..newText.length` whenever shortening or filtering `TextFieldValue.text` inside `onValueChange`.
- **Source Context:** Jetpack Compose UI Text `TextFieldValue` filtering (all Android API levels).
- **Evidence:** Shortening `TextFieldValue.text` without clamping `selection` throws `IllegalArgumentException` or places the cursor out of bounds.
