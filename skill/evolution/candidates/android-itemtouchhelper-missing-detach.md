# ItemTouchHelper Missing Detach on DestroyView
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[ItemTouchHelper Missing Detach on DestroyView]**: Calling `ItemTouchHelper.attachToRecyclerView(recyclerView)` in a `Fragment` without calling `attachToRecyclerView(null)` in `onDestroyView()` leaves `OnItemTouchListener` and `OnChildAttachStateChangeListener` attached to the `RecyclerView` -> Store the `ItemTouchHelper` instance and call `itemTouchHelper.attachToRecyclerView(null)` during `onDestroyView()`.
- **Source Context:** Generic Android RecyclerView ItemTouchHelper lifecycle audit
- **Evidence:** Duplicate `ItemTouchHelper` touch listeners fire on swipe/drag after `Fragment` view recreation when `attachToRecyclerView(null)` is omitted.
