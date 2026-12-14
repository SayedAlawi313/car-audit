# ModalBottomSheet hide() Crash
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[ModalBottomSheet hide]**: Programmatically toggling sheet visibility without awaiting hide() -> Use LaunchedEffect to await sheetState.hide() before removing composable
- **Source Context:** Generic Android Compose Material3 BottomSheet
- **Evidence:** java.lang.IllegalArgumentException: The initial value must have an associated anchor.
