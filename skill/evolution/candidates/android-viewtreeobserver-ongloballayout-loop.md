# ViewTreeObserver OnGlobalLayoutListener Loop
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[ViewTreeObserver OnGlobalLayoutListener Loop]**: Mutating view bounds inside `OnGlobalLayoutListener.onGlobalLayout()` without removing the listener triggers infinite relayout loops and leaks the observer; call `removeOnGlobalLayoutListener()` immediately upon handling.
- **Source Context:** Generic Android ViewTreeObserver layout callbacks (PR #127)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
