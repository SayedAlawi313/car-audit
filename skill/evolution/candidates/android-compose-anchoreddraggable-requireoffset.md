# Compose AnchoredDraggableState Offset Crash Without Anchors or requireOffset() Guard

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose AnchoredDraggableState Offset Crash Without Anchors or requireOffset() Guard]**: Calling `AnchoredDraggableState.requireOffset()` before `DraggableAnchors` are populated during layout/measurement throws `IllegalStateException`, and reading `offset` directly in composition causes extra recompositions -> Read `state.requireOffset().roundToInt()` inside the `Modifier.offset { IntOffset(...) }` lambda (deferring reads to layout) and initialize `DraggableAnchors` in `onSizeChanged` or `AnchoredDraggableState` constructor.
- **Source Context:** Generic Android Jetpack Compose AnchoredDraggableState runtime audit
- **Evidence:** Calling `requireOffset()` before `DraggableAnchors` are populated throws `IllegalStateException`, and reading `offset` in composition triggers extra recompositions
