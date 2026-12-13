# Compose HorizontalPager currentPage vs settledPage Mid-Drag Side Effects

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Observe `pagerState.settledPage` (rather than `pagerState.currentPage`) in `LaunchedEffect` for analytics or page-committed side effects in Compose `HorizontalPager` / `VerticalPager`.
- **Source Context:** Jetpack Compose Foundation `PagerState` (all Android API levels).
- **Evidence:** `pagerState.currentPage` updates as soon as a drag crosses the 50% threshold even if the user flings back, triggering premature or duplicate side effects.
