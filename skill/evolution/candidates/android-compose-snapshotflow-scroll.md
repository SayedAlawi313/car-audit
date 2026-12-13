# Compose Observing High-Frequency Scroll/Pager State in LaunchedEffect via snapshotFlow

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose Observing High-Frequency Scroll/Pager State in LaunchedEffect via snapshotFlow]**: Passing frequently changing `LazyListState` or `PagerState` properties as `LaunchedEffect(key)` keys cancels and restarts the coroutine on every frame -> Use `LaunchedEffect(listState) { snapshotFlow { listState.firstVisibleItemIndex }.distinctUntilChanged().collect { ... } }` to convert Compose snapshot reads into a conflated `Flow` without restarting the effect.
- **Source Context:** Generic Android Jetpack Compose snapshotFlow runtime audit
- **Evidence:** Keying `LaunchedEffect` on high-frequency scroll/pager properties cancels and restarts coroutines per frame instead of using `snapshotFlow`
