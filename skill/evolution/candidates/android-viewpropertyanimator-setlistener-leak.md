# ViewPropertyAnimator setListener Leak
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[setListener Leak]**: Animator listener holding Fragment reference leaks -> Call setListener(null) in onDestroyView
- **Source Context:** Generic Android ViewPropertyAnimator cleanup
- **Evidence:** LeakCanary detects Fragment leaked via ViewPropertyAnimator.AnimatorEventListener
