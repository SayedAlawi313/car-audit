# Compose Custom Progress Bars Missing progressBarRangeInfo for TalkBack

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Add `Modifier.semantics { progressBarRangeInfo = ProgressBarRangeInfo(progress, 0f..1f) }` to custom progress indicator Composables.
- **Source Context:** Jetpack Compose UI Semantics `ProgressBarRangeInfo` (all Android API levels).
- **Evidence:** Custom progress indicators without `progressBarRangeInfo` prevent TalkBack from announcing percentage or progress updates.
