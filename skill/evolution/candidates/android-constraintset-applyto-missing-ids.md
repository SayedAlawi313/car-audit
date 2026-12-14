# ConstraintSet applyTo Fails Without Unique View IDs
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[ConstraintSet applyTo Fails Without Unique View IDs]**: Calling `ConstraintSet.clone(constraintLayout)` or `ConstraintSet.applyTo(constraintLayout)` when any direct child `View` of `ConstraintLayout` has `View.NO_ID` (`-1`) throws `RuntimeException: All children of ConstraintLayout must have ids to use ConstraintSet` -> Ensure every dynamically added child of `ConstraintLayout` is assigned a unique ID via `View.generateViewId()` before calling `clone()` or `applyTo()`.
- **Source Context:** Generic Android ConstraintLayout ConstraintSet runtime audit
- **Evidence:** `RuntimeException: All children of ConstraintLayout must have ids to use ConstraintSet` thrown when dynamically inflated child views lack `android:id` or `generateViewId()`.
