# OverScroller Missing postInvalidateOnAnimation
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[OverScroller Missing postInvalidateOnAnimation]**: Calling `OverScroller.fling()` or `startScroll()` without calling `postInvalidateOnAnimation()` inside `View.computeScroll()` while `computeScrollOffset()` returns `true` stalls the fling/scroll animation after the first frame -> In `computeScroll()`, check `if (scroller.computeScrollOffset())`, apply `scrollTo()`/`offset`, and call `postInvalidateOnAnimation()` until the animation finishes.
- **Source Context:** Generic Android custom View OverScroller fling audit
- **Evidence:** Fling animation freezes immediately after `OverScroller.fling()` when `computeScroll()` omits `postInvalidateOnAnimation()`.
