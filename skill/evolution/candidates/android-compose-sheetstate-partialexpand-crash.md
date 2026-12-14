# Compose Material 3 ModalBottomSheet partialExpand() Crash

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Never call `sheetState.partialExpand()` on a Compose Material 3 `SheetState` configured with `skipPartiallyExpanded = true`; check `skipPartiallyExpanded` or call `expand()` / `hide()` instead.
- **Source Context:** Jetpack Compose Material 3 `ModalBottomSheet` and `SheetState` (all Android API levels).
- **Evidence:** Calling `partialExpand()` when `skipPartiallyExpanded = true` throws `IllegalStateException` at runtime because the `PartiallyExpanded` state is disabled.
