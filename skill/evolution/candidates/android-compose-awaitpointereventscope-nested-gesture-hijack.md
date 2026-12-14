# Compose `awaitPointerEventScope` Nested Gesture Hijack
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose `awaitPointerEventScope` Nested Gesture Hijack]**: - **Compose `awaitPointerEventScope` Nested Gesture Hijack**: Calling `change.consume()` unconditionally inside `awaitPointerEventScope` blocks parent `HorizontalPager`/`LazyColumn` swipe and scroll gestures -> Consume `PointerInputChange` only after verifying `!change.isConsumed` and exceeding `viewConfiguration.touchSlop`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
