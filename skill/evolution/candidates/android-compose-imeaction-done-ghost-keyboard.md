# Compose `ImeAction.Done` ghost keyboard
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose `ImeAction.Done` ghost keyboard]**: - **Compose `ImeAction.Done` ghost keyboard**: Setting `KeyboardOptions(imeAction = ImeAction.Done)` on a `TextField` clears focus without hiding the software keyboard; call `LocalSoftwareKeyboardController.current?.hide()` inside `KeyboardActions(onDone = { ... })`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
