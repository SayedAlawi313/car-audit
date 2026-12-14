# ViewGroup clipChildren false bounds
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[clipChildren False]**: Children drawn outside bounds are not clickable -> Touch events are still clipped by parent bounds regardless of clipChildren
- **Source Context:** Generic Android ViewGroup touch
- **Evidence:** Animated view expanding outside parent cannot be clicked
