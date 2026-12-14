# UI test CI animation flakiness
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[UI test CI animation flakiness]**: - **UI test CI animation flakiness**: Running Espresso or `ComposeTestRule` tests on CI emulators with system animations enabled causes non-deterministic coordinate/state flakes; disable `window_animation_scale`, `transition_animation_scale`, and `animator_duration_scale` (`0`) via `adb` before tests.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
