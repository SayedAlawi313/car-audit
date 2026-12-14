# Postpone Enter Transition
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[UI Transitions]**: Calling `postponeEnterTransition` without a timeout safety call to `startPostponedEnterTransition` -> Permanently freezes Activity rendering if image loading fails; set a max postponed delay.
- **Source Context:** Generic Android Activity shared element transition audit
- **Evidence:** Indefinitely postponed transitions block the main rendering thread until resumed or timed out.
