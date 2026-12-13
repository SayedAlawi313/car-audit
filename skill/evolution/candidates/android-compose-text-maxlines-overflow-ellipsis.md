# Compose Text maxLines Without TextOverflow.Ellipsis Clipping Text

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Always pair `maxLines` on Compose `Text(...)` with `overflow = TextOverflow.Ellipsis` when truncation should be indicated to the user.
- **Source Context:** Jetpack Compose UI Text `Text` and `TextOverflow.Ellipsis` (all Android API levels).
- **Evidence:** Setting `maxLines` without `overflow = TextOverflow.Ellipsis` clips overflowing text abruptly at the line boundary without an ellipsis indicator.
