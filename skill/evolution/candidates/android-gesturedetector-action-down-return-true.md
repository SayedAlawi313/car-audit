# GestureDetector Missed Events Without ACTION_DOWN
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[GestureDetector Missed Events Without ACTION_DOWN]**: Returning `false` from `View.onTouchEvent()` on `MotionEvent.ACTION_DOWN` (when the view is not `clickable`) causes the framework to stop delivering subsequent `ACTION_MOVE` and `ACTION_UP` events, silently breaking `GestureDetector` `onScroll`, `onFling`, and `onSingleTapConfirmed` -> Ensure `onTouchEvent()` returns `true` for `ACTION_DOWN` (or delegates to `gestureDetector.onTouchEvent(event)` with `onDown()` returning `true`).
- **Source Context:** Generic Android touch-handling and GestureDetector audit
- **Evidence:** `onFling()` and `onScroll()` callbacks never fire when `GestureDetector.SimpleOnGestureListener.onDown()` returns `false` on a non-clickable `View`.
