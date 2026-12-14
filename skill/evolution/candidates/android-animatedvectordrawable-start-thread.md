# AnimatedVectorDrawable start Thread
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[start Thread]**: Starting AVD on background thread crashes -> Dispatch AnimatedVectorDrawable.start() to UI thread
- **Source Context:** Generic Android AnimatedVectorDrawable execution
- **Evidence:** java.lang.IllegalStateException: Animators may only be run on Looper threads
