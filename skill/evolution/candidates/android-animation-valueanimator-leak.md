# ValueAnimator infinite Leak
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[ValueAnimator Leak]**: Infinite repeat ValueAnimator retains context -> Call animator.cancel() in Activity onDestroy
- **Source Context:** Generic Android ValueAnimator infinite loop
- **Evidence:** LeakCanary reports Activity leaked by android.animation.ValueAnimator
