# Compose `animateScrollToItem` out-of-bounds crash
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose `animateScrollToItem` out-of-bounds crash]**: - **Compose `animateScrollToItem` out-of-bounds crash**: Calling `animateScrollToItem(index)` or `scrollToItem(index)` without checking `index in 0 until layoutInfo.totalItemsCount` throws `IndexOutOfBoundsException` when lists are empty or stale; always bounds-check before scrolling.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
