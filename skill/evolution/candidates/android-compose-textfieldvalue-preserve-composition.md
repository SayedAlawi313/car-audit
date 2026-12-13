# Compose TextFieldValue Constructed Without Preserving composition

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Preserve `TextFieldValue.composition` (and `selection`) when updating `TextFieldValue` state in Compose instead of reconstructing `TextFieldValue(text = ...)` with default `composition = null`.
- **Source Context:** Jetpack Compose UI Text `TextFieldValue` (all Android API levels).
- **Evidence:** Reconstructing `TextFieldValue(text = ...)` without preserving `composition` drops IME composing underlines and breaks CJK or predictive keyboard input.
