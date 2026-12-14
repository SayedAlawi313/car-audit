# Compose `bringIntoViewRequester` Uncomposed Item Failure
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose `bringIntoViewRequester` Uncomposed Item Failure]**: Calling `bringIntoViewRequester.bringIntoView()` on an off-screen `LazyColumn`/`LazyRow` item silently does nothing because uncomposed items have no layout node -> Call `lazyListState.animateScrollToItem(index)` first to compose the item, then invoke `bringIntoView()`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
