# PagingDataAdapter LoadStateListener Leak
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[PagingDataAdapter LoadStateListener Leak]**: Calling `pagingAdapter.addLoadStateListener()` in `Fragment.onViewCreated()` without calling `removeLoadStateListener()` in `onDestroyView()` leaks the listener and causes stale view-binding access if the adapter outlives the view -> Store the listener reference and call `pagingAdapter.removeLoadStateListener(listener)` in `onDestroyView()`, or collect `pagingAdapter.loadStateFlow` inside `viewLifecycleOwner.lifecycleScope` with `repeatOnLifecycle`.
- **Source Context:** Generic Android Jetpack Paging 3 adapter lifecycle audit
- **Evidence:** `addLoadStateListener()` retains destroyed `Fragment` view bindings across back-stack navigation.
