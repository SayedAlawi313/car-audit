# Compose TextField Cursor State Reset
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose TextField Cursor State Reset]**: Passing a raw `String` to `TextField` while updating it asynchronously can cause cursor jumping or state reset -> Use `TextFieldValue` to explicitly manage the selection/cursor state along with the text content.
- **Source Context:** Generic Android Subsystem audit
- **Evidence:** User types quickly, and the cursor jumps to the beginning of the TextField.
