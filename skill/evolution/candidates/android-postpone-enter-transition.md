# PostponeEnterTransition Timeout Safety
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[UI Transitions]**: Calling postponeEnterTransition without a timeout safety call to startPostponedEnterTransition -> Permanently freezes Activity rendering if image loading fails; set a max postponed delay.
- **Source Context:** Generic Android runtime and UI audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-3)
