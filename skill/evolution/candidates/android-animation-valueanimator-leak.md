# ValueAnimator infinite Leak
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[ValueAnimator Leak]**: Infinite repeat ValueAnimator retains context -> Call animator.cancel() in Activity onDestroy
- **Source Context:** Generic Android ValueAnimator infinite loop
- **Evidence:** LeakCanary reports Activity leaked by android.animation.ValueAnimator
