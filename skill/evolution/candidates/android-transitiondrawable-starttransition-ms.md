# TransitionDrawable startTransition Milliseconds
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[startTransition Duration]**: Duration is in milliseconds, not frames -> Use realistic ms values (e.g. 250) instead of small ints
- **Source Context:** Generic Android TransitionDrawable animation
- **Evidence:** Transition snaps instantly because duration was passed as '1' (frame) instead of '1000' (ms)
