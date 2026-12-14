# Compose `clearFocus` Detached Node Crash
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose `clearFocus` Detached Node Crash]**: Calling `focusManager.clearFocus()` inside an async callback or after state changes remove the target composable throws `IllegalStateException` on the UI thread -> Invoke `clearFocus()` synchronously before removing the node, or guard against detached focus state.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
