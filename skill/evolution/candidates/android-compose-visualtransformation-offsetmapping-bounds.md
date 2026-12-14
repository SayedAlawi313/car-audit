# Compose VisualTransformation OffsetMapping Out-of-Bounds Crash

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Ensure custom `OffsetMapping.originalToTransformed(offset)` returns a value in `0..transformedText.length` and `transformedToOriginal(offset)` returns a value in `0..originalText.length` for every input offset, including `0` and `text.length`.
- **Source Context:** Jetpack Compose `TextField` / `BasicTextField` with custom `VisualTransformation` (all Android API levels).
- **Evidence:** Returning an out-of-range index from `OffsetMapping` throws `IllegalStateException` or `IndexOutOfBoundsException` during cursor placement, selection, or IME composition updates.
