# MotionLayout transitionToState
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[MotionLayout transition]**: Call ignored if animation is already running -> Check motionLayout.progress or use setTransition() explicitly
- **Source Context:** Generic Android MotionLayout animation
- **Evidence:** Programmatic state change ignored while user is swiping
