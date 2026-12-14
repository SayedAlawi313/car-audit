# Compose `animateScrollToItem` job queue thrashing
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose `animateScrollToItem` job queue thrashing]**: - **Compose `animateScrollToItem` job queue thrashing**: Triggering `animateScrollToItem()` repeatedly without cancelling the prior scroll job causes conflicting animations and jerky scrolling; cancel the previous scroll `Job` or conflate commands.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
