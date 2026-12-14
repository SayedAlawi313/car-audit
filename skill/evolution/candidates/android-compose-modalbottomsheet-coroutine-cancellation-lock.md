# Compose `ModalBottomSheet` coroutine cancellation lock
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose `ModalBottomSheet` coroutine cancellation lock]**: - **Compose `ModalBottomSheet` coroutine cancellation lock**: Cancelling `sheetState.show()`/`hide()` mid-animation leaves `sheetState` stuck and bricks future sheet opens; run sheet state transitions in `withContext(NonCancellable) { ... }`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
