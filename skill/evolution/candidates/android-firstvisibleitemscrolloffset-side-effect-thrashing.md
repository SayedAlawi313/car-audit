# `firstVisibleItemScrollOffset` Side-Effect Thrashing
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[`firstVisibleItemScrollOffset` Side-Effect Thrashing]**: Passing `lazyListState.firstVisibleItemScrollOffset` as a `LaunchedEffect` key cancels and restarts the coroutine on every pixel of scroll -> Use `snapshotFlow { lazyListState.firstVisibleItemScrollOffset }` inside `LaunchedEffect(Unit)` with `.distinctUntilChanged()` or `.debounce()`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
