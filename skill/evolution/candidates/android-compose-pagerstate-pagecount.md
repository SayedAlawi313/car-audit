# Compose HorizontalPager Dynamic pageCount via rememberPagerState

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose HorizontalPager Dynamic pageCount via rememberPagerState]**: Passing a static `pageCount` or recreating `PagerState` when the item count changes resets the current page index and scroll state, whereas the stable `HorizontalPager` API reads `pageCount = { ... }` as a lambda inside `rememberPagerState(pageCount = { items.size })` -> Always provide `pageCount` as a lambda to `rememberPagerState(pageCount = { ... })` so dynamic list updates preserve the active page without recreating `PagerState`.
- **Source Context:** Generic Android Jetpack Compose HorizontalPager runtime audit
- **Evidence:** Recreating `PagerState` on item count changes resets the active page index and scroll state unless `pageCount = { ... }` is passed as a lambda to `rememberPagerState`
