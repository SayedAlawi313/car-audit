# Compose Material 3 ExposedDropdownMenuBox Missing MenuAnchorType

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Pass `MenuAnchorType.PrimaryEditable` for editable dropdown text fields or `MenuAnchorType.PrimaryNotEditable` for read-only pickers to `menuAnchor(type, enabled)` in Compose Material 3 `ExposedDropdownMenuBox`.
- **Source Context:** Jetpack Compose Material 3 `ExposedDropdownMenuBoxScope.menuAnchor()` (Material 3 1.3+, all Android API levels).
- **Evidence:** Using the deprecated no-arg `menuAnchor()` or mismatching `MenuAnchorType` either suppresses the soft keyboard on editable dropdowns or pops up an unwanted keyboard on read-only pickers.
