# AnimationDrawable setOneShot Default
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[setOneShot Default]**: Default is false (loops forever) -> Call setOneShot(true) for animations that should play only once
- **Source Context:** Generic Android AnimationDrawable looping
- **Evidence:** Splash screen animation loops indefinitely
