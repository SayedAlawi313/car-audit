# AsyncListDiffer In-Place List Mutation Skips Diff
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[AsyncListDiffer In-Place List Mutation Skips Diff]**: Mutating a `MutableList` in-place and passing the same list reference to `AsyncListDiffer.submitList()` (or `ListAdapter.submitList()`) causes the reference-equality check (`newList == mList`) to short-circuit and skip diffing -> Always pass a new immutable list copy (`list.toList()`) to `submitList()`, and never mutate the backing list after submission.
- **Source Context:** Generic Android RecyclerView ListAdapter / AsyncListDiffer audit
- **Evidence:** `AsyncListDiffer.submitList(sameListRef)` returns immediately without calling `DiffUtil.calculateDiff()`, leaving the `RecyclerView` UI stale.
