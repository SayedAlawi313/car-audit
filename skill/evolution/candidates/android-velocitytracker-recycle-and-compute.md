# VelocityTracker Pool Leak and Missing computeCurrentVelocity
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[VelocityTracker Pool Leak and Missing computeCurrentVelocity]**: Calling `VelocityTracker.obtain()` without `recycle()` on `ACTION_UP`/`ACTION_CANCEL` leaks pooled `VelocityTracker` instances, and reading `getXVelocity()`/`getYVelocity()` without first calling `computeCurrentVelocity(1000, maxVelocity)` returns stale or zero velocity -> Call `computeCurrentVelocity()` before reading velocities and always `recycle()` and null out the tracker on `ACTION_UP` and `ACTION_CANCEL`.
- **Source Context:** Generic Android VelocityTracker touch-gesture audit
- **Evidence:** `getXVelocity()` returns `0` when `computeCurrentVelocity()` is omitted, or `VelocityTracker` pool exhaustion occurs on repeated gestures without `recycle()`.
