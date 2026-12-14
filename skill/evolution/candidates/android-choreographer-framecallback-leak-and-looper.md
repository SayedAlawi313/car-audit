# Choreographer FrameCallback Leak and Looper Requirement
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Choreographer FrameCallback Leak and Looper Requirement]**: Calling `Choreographer.getInstance()` on a thread without a `Looper` throws `IllegalStateException`, and failing to call `removeFrameCallback()` when a `View` or `Activity` is detached leaks the callback and its captured UI references -> Invoke `Choreographer.getInstance()` only on a Looper thread (typically main) and call `removeFrameCallback()` in `onDetachedFromWindow()` or `onStop()`.
- **Source Context:** Generic Android Choreographer frame-callback audit
- **Evidence:** `IllegalStateException: The current thread must have a looper!` when `Choreographer.getInstance()` is called from a worker thread, or retained `Activity` references from uncancelled `FrameCallback`s.
