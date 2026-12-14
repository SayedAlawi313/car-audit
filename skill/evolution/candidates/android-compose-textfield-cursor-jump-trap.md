# Compose `TextField` cursor jump trap
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose `TextField` cursor jump trap]**: - **Compose `TextField` cursor jump trap**: Filtering or formatting a plain `String` inside `onValueChange` loses cursor position and jumps the cursor to the end on every keystroke; use `TextFieldValue` and preserve `TextRange` selection.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
