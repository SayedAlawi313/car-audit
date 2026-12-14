# Path.rewind vs Path.reset Allocation in onDraw
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Path.rewind vs Path.reset Allocation in onDraw]**: Calling `Path.reset()` (or allocating a new `Path()`) inside `View.onDraw()` discards internal path buffers and forces native reallocations on every frame -> Reuse a pre-allocated `Path` instance and call `Path.rewind()` instead of `reset()` when the number of path verbs/points stays similar across frames.
- **Source Context:** Generic Android custom View Path allocation audit
- **Evidence:** Memory profiler shows repeated native `Path` buffer allocations during `onDraw()` animations when `Path.reset()` is used instead of `Path.rewind()`.
