# Compose `Pager` `beyondViewportPageCount` OOM
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose `Pager` `beyondViewportPageCount` OOM]**: - **Compose `Pager` `beyondViewportPageCount` OOM**: Setting `beyondViewportPageCount` >= 3 on `HorizontalPager`/`VerticalPager` with heavy images, maps, or video players pre-composes off-screen pages and causes OOM/jank; keep it `0` or `1` and prefetch data asynchronously.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
