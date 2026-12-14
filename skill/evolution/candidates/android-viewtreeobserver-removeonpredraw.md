# ViewTreeObserver removeOnPreDrawListener
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[ViewTreeObserver isAlive]**: Observer dies on detached views -> Call view.getViewTreeObserver().removeOnPreDrawListener() instead of a cached observer
- **Source Context:** Generic Android ViewTreeObserver
- **Evidence:** java.lang.IllegalStateException: This ViewTreeObserver is not alive, call getViewTreeObserver() again
