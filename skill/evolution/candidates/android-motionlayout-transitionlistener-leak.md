# MotionLayout TransitionListener Retained Reference
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[MotionLayout TransitionListener Retained Reference]**: Registering a `MotionLayout.TransitionListener` (or `TransitionAdapter`) that captures `Fragment` or `ViewBinding` references without removing it via `removeTransitionListener()` in `onDestroyView()` retains the destroyed view hierarchy if the `MotionLayout` outlives the fragment view -> Call `motionLayout.removeTransitionListener(listener)` in `onDestroyView()`, and avoid mutating `progress` inside `onTransitionCompleted()` without guarding against re-entrant loops.
- **Source Context:** Generic Android MotionLayout transition-listener audit
- **Evidence:** Retained `TransitionListener` holds `Fragment` view references across back-stack navigation.
