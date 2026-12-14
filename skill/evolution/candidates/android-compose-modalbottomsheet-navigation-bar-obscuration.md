# Compose `ModalBottomSheet` navigation bar obscuration
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose `ModalBottomSheet` navigation bar obscuration]**: - **Compose `ModalBottomSheet` navigation bar obscuration**: Rendering a `ModalBottomSheet` on Android 15 edge-to-edge without explicit insets places bottom content behind the system gesture bar; pass `contentWindowInsets = { WindowInsets.navigationBars }` (or `safeDrawing`).
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
