# ModalBottomSheet hide() Crash
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[ModalBottomSheet hide]**: Programmatically toggling sheet visibility without awaiting hide() -> Use LaunchedEffect to await sheetState.hide() before removing composable
- **Source Context:** Generic Android Compose Material3 BottomSheet
- **Evidence:** java.lang.IllegalArgumentException: The initial value must have an associated anchor.
