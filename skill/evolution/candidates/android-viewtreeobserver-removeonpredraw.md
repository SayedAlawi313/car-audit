# ViewTreeObserver removeOnPreDrawListener
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[ViewTreeObserver isAlive]**: Observer dies on detached views -> Call view.getViewTreeObserver().removeOnPreDrawListener() instead of a cached observer
- **Source Context:** Generic Android ViewTreeObserver
- **Evidence:** java.lang.IllegalStateException: This ViewTreeObserver is not alive, call getViewTreeObserver() again
