# AnimatedVectorDrawable start Thread
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[start Thread]**: Starting AVD on background thread crashes -> Dispatch AnimatedVectorDrawable.start() to UI thread
- **Source Context:** Generic Android AnimatedVectorDrawable execution
- **Evidence:** java.lang.IllegalStateException: Animators may only be run on Looper threads
