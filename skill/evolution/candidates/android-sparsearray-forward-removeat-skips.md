# SparseArray Forward Iteration removeAt Skips Elements
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[SparseArray Forward Iteration removeAt Skips Elements]**: Calling `sparseArray.removeAt(i)` inside a forward `for (i in 0 until sparseArray.size())` loop shifts subsequent indices left, causing the next element to be skipped and risking `IndexOutOfBoundsException` if `size()` is cached -> Iterate backward (`for (i in sparseArray.size() - 1 downTo 0)`) when calling `removeAt(i)`.
- **Source Context:** Generic Android SparseArray collection-mutation audit
- **Evidence:** Forward loop with `removeAt(i)` skips adjacent matching entries because `size()` shrinks and remaining keys shift down by 1.
