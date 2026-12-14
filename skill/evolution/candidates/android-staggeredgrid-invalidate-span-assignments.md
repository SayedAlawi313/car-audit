# StaggeredGridLayoutManager Stale Span Assignments
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[StaggeredGridLayoutManager Stale Span Assignments]**: Updating or prepending items in a `RecyclerView` using `StaggeredGridLayoutManager` without calling `invalidateSpanAssignments()` leaves gaps at the top of columns or causes items to jump during scroll -> Call `layoutManager.invalidateSpanAssignments()` when item heights or leading items change, and set `gapStrategy = StaggeredGridLayoutManager.GAP_HANDLING_NONE` if unwanted column-swapping occurs.
- **Source Context:** Generic Android StaggeredGridLayoutManager layout audit
- **Evidence:** Leading whitespace gaps appear at the top of staggered columns after prepending items when `invalidateSpanAssignments()` is omitted.
