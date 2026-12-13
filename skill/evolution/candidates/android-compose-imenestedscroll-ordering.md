# Compose imeNestedScroll Modifier Ordering and API 30+ Requirement

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose imeNestedScroll Modifier Ordering and API 30+ Requirement]**: Applying `Modifier.imeNestedScroll()` on a scrollable container without `Modifier.imePadding()` or without edge-to-edge / `adjustResize` leaves the list covered by the keyboard or disables interactive IME drag-dismissal on Android 11+ (API 30+) -> Pair `Modifier.imePadding()` and `Modifier.imeNestedScroll()` on the scrollable container alongside `enableEdgeToEdge()`.
- **Source Context:** Generic Android Jetpack Compose imeNestedScroll runtime audit
- **Evidence:** `Modifier.imeNestedScroll()` without `Modifier.imePadding()` and `enableEdgeToEdge()` disables interactive IME drag-dismissal or leaves content obscured
