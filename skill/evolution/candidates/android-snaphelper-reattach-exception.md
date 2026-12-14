# SnapHelper Re-Attach Throws IllegalStateException
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[SnapHelper Re-Attach Throws IllegalStateException]**: Calling `SnapHelper.attachToRecyclerView(recyclerView)` on a `RecyclerView` that already has an `OnFlingListener` attached (such as during `Fragment` view recreation or adapter re-binding) throws `IllegalStateException: An instance of OnFlingListener already set` -> Call `snapHelper.attachToRecyclerView(null)` in `onDestroyView()` or before re-attaching a `SnapHelper`.
- **Source Context:** Generic Android RecyclerView SnapHelper lifecycle audit
- **Evidence:** `IllegalStateException: An instance of OnFlingListener already set` thrown when `PagerSnapHelper` or `LinearSnapHelper` is attached twice without detaching.
