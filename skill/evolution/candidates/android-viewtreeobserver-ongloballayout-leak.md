# ViewTreeObserver OnGlobalLayoutListener Leak
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[ViewTreeObserver OnGlobalLayoutListener Leak]**: Adding an `OnGlobalLayoutListener` via `view.viewTreeObserver.addOnGlobalLayoutListener()` without removing it inside the callback or on `onDetachedFromWindow()` causes the listener to fire on every layout pass and retain the `View`/`Fragment` -> Capture `val vto = view.viewTreeObserver`, check `if (vto.isAlive) vto.removeOnGlobalLayoutListener(this)` once the measurement is read, and also clean up in `onDestroyView()`.
- **Source Context:** Generic Android ViewTreeObserver layout-listener audit
- **Evidence:** Unremoved `OnGlobalLayoutListener` continues firing on every parent relayout and retains destroyed `Fragment` view hierarchies.
